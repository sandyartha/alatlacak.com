import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';
import { checkRateLimit } from '@/lib/rate-limiter';
import { verifyCaptcha } from '@/lib/captcha';
// Stack Auth removed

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

// Types for typed Neon query results

function castRows(result: unknown): Array<Record<string, unknown>> {
  if (Array.isArray(result)) {
    return result as Array<Record<string, unknown>>;
  }
  if (result && typeof result === 'object' && 'rows' in (result as Record<string, unknown>)) {
    const rows = (result as { rows?: unknown }).rows;
    return Array.isArray(rows) ? (rows as Array<Record<string, unknown>>) : [];
  }
  return [];
}

function getStr(row: Record<string, unknown>, key: string): string | null {
  const v = row[key];
  return typeof v === 'string' ? v : null;
}

function getNum(row: Record<string, unknown>, key: string): number | null {
  const v = row[key];
  if (typeof v === 'number') return v;
  if (typeof v === 'string' && v.trim() !== '' && !Number.isNaN(Number(v))) return Number(v);
  return null;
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

// API Key verification function
function verifyApiKey(req: NextRequest): boolean {
  const provided = req.headers.get('x-api-key');
  const expected = process.env.API_SECRET_KEY;
  return !!expected && provided === expected;
}

export async function POST(request: NextRequest) {
  try {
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
        const result = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM ${tableName}
          WHERE prefix IS NOT NULL AND city IS NOT NULL AND city != ''
          ORDER BY LENGTH(prefix::text) DESC, prefix ASC
        `;
        const rows = castRows(result);
        
        for (const row of rows) {
          const rec = row as Record<string, unknown>;
          const prefix = toPrefixString(rec["prefix"]);
          if (!prefix || prefix.length < 3) {
            continue;
          }
          
          allData.push({
            prefix: prefix,
            city: getStr(rec, 'city')?.trim() ?? null,
            provider: getStr(rec, 'provider')?.trim()?.toUpperCase() ?? null,
            sim_card: getStr(rec, 'sim_card')?.trim()?.toUpperCase() ?? null,
            province: getStr(rec, 'province')?.trim() ?? null,
            nation: getStr(rec, 'nation')?.trim() ?? null,
            latitude: getNum(rec, 'latitude'),
            longitude: getNum(rec, 'longitude'),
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
        const result = await getDatabase()`
          SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
          FROM ${tableName}
          WHERE prefix IS NOT NULL AND city IS NOT NULL AND city != ''
          ORDER BY LENGTH(prefix::text) DESC, prefix ASC
        `;
        const rows = castRows(result);
        
        for (const row of rows) {
          const rec = row as Record<string, unknown>;
          const prefix = toPrefixString(rec["prefix"]);
          if (!prefix || prefix.length < 3) {
            continue;
          }
          
          allData.push({
            prefix: prefix,
            city: getStr(rec, 'city')?.trim() ?? null,
            provider: getStr(rec, 'provider')?.trim()?.toUpperCase() ?? null,
            sim_card: getStr(rec, 'sim_card')?.trim()?.toUpperCase() ?? null,
            province: getStr(rec, 'province')?.trim() ?? null,
            nation: getStr(rec, 'nation')?.trim() ?? null,
            latitude: getNum(rec, 'latitude'),
            longitude: getNum(rec, 'longitude'),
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