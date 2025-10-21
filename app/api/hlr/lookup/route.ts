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
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-CSRF-Token, X-Session-Token, X-Requested-With, X-API-Key',
});

// API Key verification function
function verifyApiKey(req: NextRequest): boolean {
  const provided = req.headers.get('x-api-key');
  const expected = process.env.API_SECRET_KEY;
  
  // Debug logging
  console.log('API Key verification:', {
    provided: provided ? 'Present' : 'Missing',
    expected: expected ? 'Set' : 'Not set',
    nodeEnv: process.env.NODE_ENV
  });
  
  // In production, API_SECRET_KEY must be set
  if (process.env.NODE_ENV === 'production') {
    if (!expected) {
      console.error('API_SECRET_KEY not set in production - blocking access');
      return false;
    }
    if (!provided) {
      console.error('X-API-Key header missing in production');
      return false;
    }
    const isValid = provided === expected;
    console.log('API key validation result:', isValid);
    return isValid;
  }
  
  // In development, allow access if no API_SECRET_KEY is set
  if (!expected) {
    console.warn('API_SECRET_KEY not set - allowing access in development mode');
    return true;
  }
  
  return provided === expected;
}

// Handle CORS preflight requests
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: getCorsHeaders(request),
  });
}

export async function POST(request: NextRequest) {
  try {
    // Additional security checks
    const userAgent = request.headers.get('user-agent')?.toLowerCase() || '';
    const suspiciousAgents = ['bot', 'crawler', 'spider', 'scraper', 'automation', 'selenium', 'phantom', 'headless'];
    
    if (suspiciousAgents.some(agent => userAgent.includes(agent))) {
      console.log('Blocked suspicious user agent:', userAgent);
      return NextResponse.json(
        { error: 'Access denied - suspicious activity detected' },
        { status: 403, headers: getCorsHeaders(request) }
      );
    }

    // API key authentication
    if (!verifyApiKey(request)) {
      return NextResponse.json(
        { error: 'Unauthorized - API key required' },
        { status: 401, headers: getCorsHeaders(request) }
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

    // Rate limiting check - 1 request per minute to prevent scraping
    const rateLimitResult = await checkRateLimit(request, {
      windowMs: 60 * 1000, // 1 minute
      maxRequests: 1, // 1 request per minute to prevent scraping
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
            'X-RateLimit-Limit': '1',
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': rateLimitResult.resetTime.toString()
          }
        }
      );
    }

    let requestBody;
    try {
      requestBody = await request.json();
    } catch (error) {
      console.error('JSON parse error:', error);
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400, headers: getCorsHeaders(request) }
      );
    }

    const { number, captchaToken } = requestBody;
    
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
    console.log(`Normalized number: ${normalized}`);
    if (!normalized) {
      return NextResponse.json(
        { error: 'Invalid phone number' },
        { status: 400, headers: getCorsHeaders(request) }
      );
    }

    // Find best match using simple approach
    const normalizedDigits = normalized.replace(/\D/g, '');
    const prefixLengths = [4, 5, 6, 7, 8]; // Common prefix lengths
    
    let best = null;
    
    // Try to find exact match first
    for (const length of prefixLengths) {
      if (normalizedDigits.length < length) continue;
      
      const prefix = normalizedDigits.substring(0, length);
      console.log(`Trying prefix: ${prefix}`);
      
      // Try each table separately with hardcoded queries
      try {
        // Try Telkomsel first (most common)
        const telkomselResult = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM telkomsel
          WHERE prefix = ${prefix}
          AND city IS NOT NULL AND city != ''
          LIMIT 1
        `;
        
        if (telkomselResult.length > 0) {
          const row = telkomselResult[0];
          const prefixStr = toPrefixString(row.prefix);
          if (prefixStr && prefixStr.length >= 3) {
            best = {
              prefix: prefixStr,
              city: row.city ? row.city.trim() : null,
              provider: row.provider ? row.provider.trim().toUpperCase() : null,
              sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
              province: row.province ? row.province.trim() : null,
              nation: row.nation ? row.nation.trim() : null,
              latitude: row.latitude ? parseFloat(row.latitude) : null,
              longitude: row.longitude ? parseFloat(row.longitude) : null,
              source_file: 'telkomsel'
            };
            console.log(`Found match with prefix: ${prefixStr} in telkomsel`);
            break;
          }
        }
        
        // Try Indosat
        const indosatResult = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM indosat
          WHERE prefix = ${prefix}
          AND city IS NOT NULL AND city != ''
          LIMIT 1
        `;
        
        if (indosatResult.length > 0) {
          const row = indosatResult[0];
          const prefixStr = toPrefixString(row.prefix);
          if (prefixStr && prefixStr.length >= 3) {
            best = {
              prefix: prefixStr,
              city: row.city ? row.city.trim() : null,
              provider: row.provider ? row.provider.trim().toUpperCase() : null,
              sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
              province: row.province ? row.province.trim() : null,
              nation: row.nation ? row.nation.trim() : null,
              latitude: row.latitude ? parseFloat(row.latitude) : null,
              longitude: row.longitude ? parseFloat(row.longitude) : null,
              source_file: 'indosat'
            };
            console.log(`Found match with prefix: ${prefixStr} in indosat`);
            break;
          }
        }
        
        // Try XL
        const xlResult = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM xl
          WHERE prefix = ${prefix}
          AND city IS NOT NULL AND city != ''
          LIMIT 1
        `;
        
        if (xlResult.length > 0) {
          const row = xlResult[0];
          const prefixStr = toPrefixString(row.prefix);
          if (prefixStr && prefixStr.length >= 3) {
            best = {
              prefix: prefixStr,
              city: row.city ? row.city.trim() : null,
              provider: row.provider ? row.provider.trim().toUpperCase() : null,
              sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
              province: row.province ? row.province.trim() : null,
              nation: row.nation ? row.nation.trim() : null,
              latitude: row.latitude ? parseFloat(row.latitude) : null,
              longitude: row.longitude ? parseFloat(row.longitude) : null,
              source_file: 'xl'
            };
            console.log(`Found match with prefix: ${prefixStr} in xl`);
            break;
          }
        }
        
        // Try Tri
        const triResult = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM tri
          WHERE prefix = ${prefix}
          AND city IS NOT NULL AND city != ''
          LIMIT 1
        `;
        
        if (triResult.length > 0) {
          const row = triResult[0];
          const prefixStr = toPrefixString(row.prefix);
          if (prefixStr && prefixStr.length >= 3) {
            best = {
              prefix: prefixStr,
              city: row.city ? row.city.trim() : null,
              provider: row.provider ? row.provider.trim().toUpperCase() : null,
              sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
              province: row.province ? row.province.trim() : null,
              nation: row.nation ? row.nation.trim() : null,
              latitude: row.latitude ? parseFloat(row.latitude) : null,
              longitude: row.longitude ? parseFloat(row.longitude) : null,
              source_file: 'tri'
            };
            console.log(`Found match with prefix: ${prefixStr} in tri`);
            break;
          }
        }
        
        // Try Axis
        const axisResult = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM axis
          WHERE prefix = ${prefix}
          AND city IS NOT NULL AND city != ''
          LIMIT 1
        `;
        
        if (axisResult.length > 0) {
          const row = axisResult[0];
          const prefixStr = toPrefixString(row.prefix);
          if (prefixStr && prefixStr.length >= 3) {
            best = {
              prefix: prefixStr,
              city: row.city ? row.city.trim() : null,
              provider: row.provider ? row.provider.trim().toUpperCase() : null,
              sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
              province: row.province ? row.province.trim() : null,
              nation: row.nation ? row.nation.trim() : null,
              latitude: row.latitude ? parseFloat(row.latitude) : null,
              longitude: row.longitude ? parseFloat(row.longitude) : null,
              source_file: 'axis'
            };
            console.log(`Found match with prefix: ${prefixStr} in axis`);
            break;
          }
        }
        
        // Try Smartfren
        const smartfrenResult = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM smartfren
          WHERE prefix = ${prefix}
          AND city IS NOT NULL AND city != ''
          LIMIT 1
        `;
        
        if (smartfrenResult.length > 0) {
          const row = smartfrenResult[0];
          const prefixStr = toPrefixString(row.prefix);
          if (prefixStr && prefixStr.length >= 3) {
            best = {
              prefix: prefixStr,
              city: row.city ? row.city.trim() : null,
              provider: row.provider ? row.provider.trim().toUpperCase() : null,
              sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
              province: row.province ? row.province.trim() : null,
              nation: row.nation ? row.nation.trim() : null,
              latitude: row.latitude ? parseFloat(row.latitude) : null,
              longitude: row.longitude ? parseFloat(row.longitude) : null,
              source_file: 'smartfren'
            };
            console.log(`Found match with prefix: ${prefixStr} in smartfren`);
            break;
          }
        }
        
      } catch (error) {
        console.log(`Error querying with prefix ${prefix}:`, error instanceof Error ? error.message : String(error));
        continue;
      }
      
      if (best) break;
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
  // API key authentication
  if (!verifyApiKey(request)) {
    return NextResponse.json(
      { error: 'Unauthorized - API key required' },
      { status: 401, headers: getCorsHeaders(request) }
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
    console.log(`Normalized number: ${normalized}`);
    if (!normalized) {
      return NextResponse.json(
        { error: 'Invalid phone number' },
        { status: 400, headers: getCorsHeaders(request) }
      );
    }

    // Find best match using simple approach
    const normalizedDigits = normalized.replace(/\D/g, '');
    const prefixLengths = [4, 5, 6, 7, 8]; // Common prefix lengths
    
    let best = null;
    
    // Try to find exact match first
    for (const length of prefixLengths) {
      if (normalizedDigits.length < length) continue;
      
      const prefix = normalizedDigits.substring(0, length);
      console.log(`Trying prefix: ${prefix}`);
      
      // Try each table separately with hardcoded queries
      try {
        // Try Telkomsel first (most common)
        const telkomselResult = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM telkomsel
          WHERE prefix = ${prefix}
          AND city IS NOT NULL AND city != ''
          LIMIT 1
        `;
        
        if (telkomselResult.length > 0) {
          const row = telkomselResult[0];
          const prefixStr = toPrefixString(row.prefix);
          if (prefixStr && prefixStr.length >= 3) {
            best = {
              prefix: prefixStr,
              city: row.city ? row.city.trim() : null,
              provider: row.provider ? row.provider.trim().toUpperCase() : null,
              sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
              province: row.province ? row.province.trim() : null,
              nation: row.nation ? row.nation.trim() : null,
              latitude: row.latitude ? parseFloat(row.latitude) : null,
              longitude: row.longitude ? parseFloat(row.longitude) : null,
              source_file: 'telkomsel'
            };
            console.log(`Found match with prefix: ${prefixStr} in telkomsel`);
            break;
          }
        }
        
        // Try Indosat
        const indosatResult = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM indosat
          WHERE prefix = ${prefix}
          AND city IS NOT NULL AND city != ''
          LIMIT 1
        `;
        
        if (indosatResult.length > 0) {
          const row = indosatResult[0];
          const prefixStr = toPrefixString(row.prefix);
          if (prefixStr && prefixStr.length >= 3) {
            best = {
              prefix: prefixStr,
              city: row.city ? row.city.trim() : null,
              provider: row.provider ? row.provider.trim().toUpperCase() : null,
              sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
              province: row.province ? row.province.trim() : null,
              nation: row.nation ? row.nation.trim() : null,
              latitude: row.latitude ? parseFloat(row.latitude) : null,
              longitude: row.longitude ? parseFloat(row.longitude) : null,
              source_file: 'indosat'
            };
            console.log(`Found match with prefix: ${prefixStr} in indosat`);
            break;
          }
        }
        
        // Try XL
        const xlResult = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM xl
          WHERE prefix = ${prefix}
          AND city IS NOT NULL AND city != ''
          LIMIT 1
        `;
        
        if (xlResult.length > 0) {
          const row = xlResult[0];
          const prefixStr = toPrefixString(row.prefix);
          if (prefixStr && prefixStr.length >= 3) {
            best = {
              prefix: prefixStr,
              city: row.city ? row.city.trim() : null,
              provider: row.provider ? row.provider.trim().toUpperCase() : null,
              sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
              province: row.province ? row.province.trim() : null,
              nation: row.nation ? row.nation.trim() : null,
              latitude: row.latitude ? parseFloat(row.latitude) : null,
              longitude: row.longitude ? parseFloat(row.longitude) : null,
              source_file: 'xl'
            };
            console.log(`Found match with prefix: ${prefixStr} in xl`);
            break;
          }
        }
        
        // Try Tri
        const triResult = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM tri
          WHERE prefix = ${prefix}
          AND city IS NOT NULL AND city != ''
          LIMIT 1
        `;
        
        if (triResult.length > 0) {
          const row = triResult[0];
          const prefixStr = toPrefixString(row.prefix);
          if (prefixStr && prefixStr.length >= 3) {
            best = {
              prefix: prefixStr,
              city: row.city ? row.city.trim() : null,
              provider: row.provider ? row.provider.trim().toUpperCase() : null,
              sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
              province: row.province ? row.province.trim() : null,
              nation: row.nation ? row.nation.trim() : null,
              latitude: row.latitude ? parseFloat(row.latitude) : null,
              longitude: row.longitude ? parseFloat(row.longitude) : null,
              source_file: 'tri'
            };
            console.log(`Found match with prefix: ${prefixStr} in tri`);
            break;
          }
        }
        
        // Try Axis
        const axisResult = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM axis
          WHERE prefix = ${prefix}
          AND city IS NOT NULL AND city != ''
          LIMIT 1
        `;
        
        if (axisResult.length > 0) {
          const row = axisResult[0];
          const prefixStr = toPrefixString(row.prefix);
          if (prefixStr && prefixStr.length >= 3) {
            best = {
              prefix: prefixStr,
              city: row.city ? row.city.trim() : null,
              provider: row.provider ? row.provider.trim().toUpperCase() : null,
              sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
              province: row.province ? row.province.trim() : null,
              nation: row.nation ? row.nation.trim() : null,
              latitude: row.latitude ? parseFloat(row.latitude) : null,
              longitude: row.longitude ? parseFloat(row.longitude) : null,
              source_file: 'axis'
            };
            console.log(`Found match with prefix: ${prefixStr} in axis`);
            break;
          }
        }
        
        // Try Smartfren
        const smartfrenResult = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM smartfren
          WHERE prefix = ${prefix}
          AND city IS NOT NULL AND city != ''
          LIMIT 1
        `;
        
        if (smartfrenResult.length > 0) {
          const row = smartfrenResult[0];
          const prefixStr = toPrefixString(row.prefix);
          if (prefixStr && prefixStr.length >= 3) {
            best = {
              prefix: prefixStr,
              city: row.city ? row.city.trim() : null,
              provider: row.provider ? row.provider.trim().toUpperCase() : null,
              sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
              province: row.province ? row.province.trim() : null,
              nation: row.nation ? row.nation.trim() : null,
              latitude: row.latitude ? parseFloat(row.latitude) : null,
              longitude: row.longitude ? parseFloat(row.longitude) : null,
              source_file: 'smartfren'
            };
            console.log(`Found match with prefix: ${prefixStr} in smartfren`);
            break;
          }
        }
        
      } catch (error) {
        console.log(`Error querying with prefix ${prefix}:`, error instanceof Error ? error.message : String(error));
        continue;
      }
      
      if (best) break;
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
