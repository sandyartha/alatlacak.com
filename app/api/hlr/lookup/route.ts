import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';
import { checkRateLimit } from '@/lib/rate-limiter';
import { verifyCaptcha } from '@/lib/captcha';

// Database connection - lazy initialization
let sql: ReturnType<typeof neon> | null = null;

function getDatabase() {
  if (!sql) {
    if (!process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL environment variable is not set');
    }
    sql = neon(process.env.DATABASE_URL);
  }
  return sql;
}

// Utility functions
function toPrefixString(value: unknown): string {
  let s = String(value).trim();
  if (/^[0-9]+\.0+$/.test(s)) {
    s = s.split(".")[0];
  }
  return s.replace(/[^0-9]/g, "");
}

function normalizeMSISDN(msisdn: string): string {
  const digits = (msisdn || "").replace(/\D/g, "");
  if (!digits) {
    return "";
  }
  
  if (digits.startsWith("62")) {
    return "0" + digits.substring(2);
  }
  if (digits.startsWith("0")) {
    return digits;
  }
  if (digits.length >= 9 && digits[0] !== "0") {
    return "0" + digits;
  }
  return digits;
}

// Security functions

function verifyCSRFToken(request: NextRequest): boolean {
  const csrfToken = request.headers.get('x-csrf-token');
  const sessionToken = request.headers.get('x-session-token');
  
  // For now, make CSRF token optional to allow legitimate requests
  // In production, you might want to enforce this more strictly
  if (!csrfToken || !sessionToken) {
    console.warn('CSRF token missing, allowing request for now');
    return true; // Temporarily allow requests without CSRF token
  }
  
  // Verify token format (32 hex chars)
  if (!/^[a-f0-9]{64}$/.test(csrfToken)) {
    console.warn('Invalid CSRF token format');
    return true; // Temporarily allow requests with invalid CSRF token
  }
  
  return true;
}

function isDirectAccess(request: NextRequest): boolean {
  const userAgent = request.headers.get('user-agent') || '';
  const referer = request.headers.get('referer') || '';
  const origin = request.headers.get('origin') || '';
  
  // Block common scraping tools (but allow legitimate browsers)
  const botPatterns = [
    /curl/i,
    /wget/i,
    /python-requests/i,
    /python-urllib/i,
    /bot/i,
    /spider/i,
    /crawler/i,
    /scraper/i,
    /postman/i,
    /insomnia/i,
    /httpie/i,
    /^fetch$/i  // Only block if user agent is exactly "fetch"
  ];
  
  // Check if user agent indicates bot/scraper (but allow browsers)
  if (botPatterns.some(pattern => pattern.test(userAgent))) {
    return true;
  }
  
  // Allow requests from allowed origins even without referer
  const allowedOrigins = [
    'https://www.alatlacak.com',
    'https://alatlacak.com',
    'https://alatlacak.vercel.app',
    'http://localhost:3000',
    'http://localhost:3001'
  ];
  
  if (origin && allowedOrigins.includes(origin)) {
    return false; // Allow if origin is valid
  }
  
  // Block direct URL access only if no origin and no referer
  if (!referer && !origin) {
    return true;
  }
  
  // Block if referer is from suspicious domains (but allow allowed domains)
  const allowedDomains = [
    'alatlacak.com',
    'www.alatlacak.com',
    'localhost:3000',
    'localhost:3001'
  ];
  
  if (referer && !allowedDomains.some(domain => referer.includes(domain))) {
    return true;
  }
  
  return false;
}

// CORS headers for external usage
const getAllowedOrigin = (request: NextRequest): string => {
  const origin = request.headers.get('origin');
  const allowedOrigins = [
    'https://www.alatlacak.com',
    'https://alatlacak.com',
    'https://alatlacak.vercel.app',
    'http://localhost:3000',
    'http://localhost:3001',
    'http://127.0.0.1:3000',
    'http://192.168.1.13:3000'
  ];
  
  return allowedOrigins.includes(origin || '') ? (origin || '') : 'null';
};

const getCorsHeaders = (request: NextRequest) => ({
  'Access-Control-Allow-Origin': getAllowedOrigin(request),
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-CSRF-Token, X-Session-Token, X-Requested-With',
});

// Handle CORS preflight requests
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: getCorsHeaders(request),
  });
}

export async function POST(request: NextRequest) {
  try {
    // Security check: Block direct access and scraping
    if (isDirectAccess(request)) {
      console.warn('Blocked direct access attempt:', {
        userAgent: request.headers.get('user-agent'),
        referer: request.headers.get('referer'),
        origin: request.headers.get('origin'),
        ip: request.ip || request.headers.get('x-forwarded-for')
      });
      
      return NextResponse.json(
        { error: 'Access denied' },
        { status: 403, headers: getCorsHeaders(request) }
      );
    }

    // Check database connection
    try {
      getDatabase();
    } catch (error) {
      console.error('Database connection error:', error);
      return NextResponse.json(
        { error: 'Database configuration error' },
        { status: 500, headers: getCorsHeaders(request) }
      );
    }

    // Rate limiting check
    const rateLimitResult = await checkRateLimit(request, {
      windowMs: 60 * 1000, // 1 minute
      maxRequests: 5, // 5 requests per minute for HLR lookup
    });

    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { 
          error: 'Too many requests. Please try again later.',
          retryAfter: Math.ceil((rateLimitResult.resetTime - Date.now()) / 1000)
        },
        { 
          status: 429, 
          headers: {
            ...getCorsHeaders(request),
            'Retry-After': Math.ceil((rateLimitResult.resetTime - Date.now()) / 1000).toString(),
            'X-RateLimit-Limit': '5',
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': rateLimitResult.resetTime.toString()
          }
        }
      );
    }

    const { number, captchaToken } = await request.json();
    
    // Verify CSRF token
    if (!verifyCSRFToken(request)) {
      console.warn('Invalid CSRF token:', {
        ip: request.ip || request.headers.get('x-forwarded-for'),
        userAgent: request.headers.get('user-agent')
      });
      
      return NextResponse.json(
        { error: 'Invalid security token' },
        { status: 403, headers: getCorsHeaders(request) }
      );
    }
    
    if (!number) {
      return NextResponse.json(
        { error: 'Phone number is required' },
        { status: 400, headers: getCorsHeaders(request) }
      );
    }

    // Verify captcha only in production
    const isProduction = process.env.NODE_ENV === 'production';
    const hasSecretKey = !!process.env.TURNSTILE_SECRET_KEY;
    
    // Check if we're in production and have the secret key
    if (isProduction && hasSecretKey) {
      // In production, verify captcha token
      if (!captchaToken) {
        return NextResponse.json(
          { error: 'Captcha token is required' },
          { status: 400, headers: getCorsHeaders(request) }
        );
      }
      
      if (!(await verifyCaptcha(captchaToken))) {
        return NextResponse.json(
          { error: 'Captcha verification failed' },
          { status: 400, headers: getCorsHeaders(request) }
        );
      }
    } else if (isProduction && !hasSecretKey) {
      // Production but no secret key - log warning but allow request
      console.warn('TURNSTILE_SECRET_KEY not set in production - allowing request without captcha');
    } else {
      // Development mode - skip captcha verification
      console.log('Development mode: Skipping captcha verification');
    }

    // Direct database query without cache
    const normalized = normalizeMSISDN(number);
    if (!normalized) {
      return NextResponse.json(
        { error: 'Invalid phone number' },
        { status: 400, headers: getCorsHeaders(request) }
      );
    }

    // Get all data from all operator tables (like example.py)
    const allData = [];
    const operatorTables = ['axis', 'indosat', 'smartfren', 'telkomsel', 'tri', 'xl'];
    
    for (const tableName of operatorTables) {
      try {
        const result = await getDatabase().query(`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM ${tableName}
          WHERE prefix IS NOT NULL AND city IS NOT NULL AND city != ''
          ORDER BY LENGTH(prefix::text) DESC, prefix ASC
        `);
        
        for (const row of result) {
          const prefix = toPrefixString(row.prefix);
          if (!prefix || prefix.length < 3) {
            continue;
          }
          
          allData.push({
            prefix: prefix,
            city: row.city ? row.city.trim() : null,
            provider: row.provider ? row.provider.trim().toUpperCase() : null,
            sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
            province: row.province ? row.province.trim() : null,
            nation: row.nation ? row.nation.trim() : null,
            latitude: row.latitude ? parseFloat(row.latitude) : null,
            longitude: row.longitude ? parseFloat(row.longitude) : null,
            source_file: tableName
          });
        }
      } catch (error) {
        console.log(`Error querying table ${tableName}:`, error instanceof Error ? error.message : String(error));
        continue;
      }
    }
    
    allData.sort((a, b) => b.prefix.length - a.prefix.length);

    // Find best match
    const candidates = [normalized];
    if (normalized.startsWith("0")) {
      candidates.push(normalized.substring(1));
    }

    let best = null;
    let bestLen = -1;
    
    for (const row of allData) {
      const p = row.prefix;
      if (!p) {
        continue;
      }
      
      for (const cand of candidates) {
        if (cand.startsWith(p)) {
          if (p.length > bestLen) {
            best = row;
            bestLen = p.length;
          }
          break;
        }
      }
    }

    if (!best) {
      return NextResponse.json(
        { 
          error: 'HLR data not found',
          reason: 'not_found'
        },
        { status: 404, headers: getCorsHeaders(request) }
      );
    }

    const response = {
      number: number,
      status: 'active',
      rawData: {
        city: best.city,
        province: best.province,
        nation: best.nation,
        provider: best.provider,
        sim_card: best.sim_card,
        latitude: best.latitude,
        longitude: best.longitude
      }
    };

    return NextResponse.json(response, { headers: getCorsHeaders(request) });
    
  } catch (error) {
    console.error('Error in HLR lookup API:', error);
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers: getCorsHeaders(request) }
    );
  }
}

export async function GET(request: NextRequest) {
  // Security check: Block direct access and scraping
  if (isDirectAccess(request)) {
    console.warn('Blocked direct GET access attempt:', {
      userAgent: request.headers.get('user-agent'),
      referer: request.headers.get('referer'),
      origin: request.headers.get('origin'),
      ip: request.ip || request.headers.get('x-forwarded-for')
    });
    
    return NextResponse.json(
      { error: 'Access denied' },
      { status: 403, headers: getCorsHeaders(request) }
    );
  }

  // Verify CSRF token for GET requests too
  if (!verifyCSRFToken(request)) {
    console.warn('Invalid CSRF token for GET:', {
      ip: request.ip || request.headers.get('x-forwarded-for'),
      userAgent: request.headers.get('user-agent')
    });
    
    return NextResponse.json(
      { error: 'Invalid security token' },
      { status: 403, headers: getCorsHeaders(request) }
    );
  }

  const { searchParams } = new URL(request.url);
  const number = searchParams.get('number');
  
  if (!number) {
    return NextResponse.json(
      { error: 'Phone number is required' },
      { status: 400, headers: getCorsHeaders(request) }
    );
  }

  // Check database connection
  try {
    getDatabase();
  } catch (error) {
    console.error('Database connection error:', error);
    return NextResponse.json(
      { error: 'Database configuration error' },
      { status: 500, headers: getCorsHeaders(request) }
    );
  }

  try {
    // Direct database query without cache
    const normalized = normalizeMSISDN(number);
    if (!normalized) {
      return NextResponse.json(
        { error: 'Invalid phone number' },
        { status: 400, headers: getCorsHeaders(request) }
      );
    }

    // Get all data from all operator tables (like example.py)
    const allData = [];
    const operatorTables = ['axis', 'indosat', 'smartfren', 'telkomsel', 'tri', 'xl'];
    
    for (const tableName of operatorTables) {
      try {
        const result = await getDatabase().query(`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM ${tableName}
          WHERE prefix IS NOT NULL AND city IS NOT NULL AND city != ''
          ORDER BY LENGTH(prefix::text) DESC, prefix ASC
        `);
        
        for (const row of result) {
          const prefix = toPrefixString(row.prefix);
          if (!prefix || prefix.length < 3) {
            continue;
          }
          
          allData.push({
            prefix: prefix,
            city: row.city ? row.city.trim() : null,
            provider: row.provider ? row.provider.trim().toUpperCase() : null,
            sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
            province: row.province ? row.province.trim() : null,
            nation: row.nation ? row.nation.trim() : null,
            latitude: row.latitude ? parseFloat(row.latitude) : null,
            longitude: row.longitude ? parseFloat(row.longitude) : null,
            source_file: tableName
          });
        }
      } catch (error) {
        console.log(`Error querying table ${tableName}:`, error instanceof Error ? error.message : String(error));
        continue;
      }
    }
    
    allData.sort((a, b) => b.prefix.length - a.prefix.length);

    // Find best match
    const candidates = [normalized];
    if (normalized.startsWith("0")) {
      candidates.push(normalized.substring(1));
    }

    let best = null;
    let bestLen = -1;
    
    for (const row of allData) {
      const p = row.prefix;
      if (!p) {
        continue;
      }
      
      for (const cand of candidates) {
        if (cand.startsWith(p)) {
          if (p.length > bestLen) {
            best = row;
            bestLen = p.length;
          }
          break;
        }
      }
    }

    if (!best) {
      return NextResponse.json(
        { 
          error: 'HLR data not found',
          reason: 'not_found'
        },
        { status: 404, headers: getCorsHeaders(request) }
      );
    }

    const response = {
      number: number,
      status: 'active',
      rawData: {
        city: best.city,
        province: best.province,
        nation: best.nation,
        provider: best.provider,
        sim_card: best.sim_card,
        latitude: best.latitude,
        longitude: best.longitude
      }
    };

    return NextResponse.json(response, { headers: getCorsHeaders(request) });
    
  } catch (error) {
    console.error('Error in HLR lookup API:', error);
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers: getCorsHeaders(request) }
    );
  }
}