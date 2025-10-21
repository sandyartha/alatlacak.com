import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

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

function json(status: number, body: unknown, request: NextRequest) {
  return NextResponse.json(body, { status, headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': request.headers.get('origin') || 'https://www.alatlacak.com',
    'Vary': 'Origin',
  }});
}

function isAuthorizedHost(req: NextRequest): boolean {
  const host = req.headers.get('host') || '';
  return host === 'www.alatlacak.com' || host === 'alatlacak.com';
}

function isAuthorizedOriginOrReferer(req: NextRequest): boolean {
  const origin = req.headers.get('origin') || '';
  const referer = req.headers.get('referer') || '';
  const allowed = ['https://www.alatlacak.com', 'https://alatlacak.com'];
  return allowed.some(a => origin.startsWith(a) || referer.startsWith(a));
}

function verifyApiKey(req: NextRequest): boolean {
  const provided = req.headers.get('x-api-key');
  const expected = process.env.API_SECRET_KEY;
  return !!expected && provided === expected;
}

export async function GET(request: NextRequest) {
  try {
    // 1) Host protection
    if (!isAuthorizedHost(request)) {
      return json(403, { error: 'Forbidden host' }, request);
    }

    // 2) Origin/Referer enforcement
    if (!isAuthorizedOriginOrReferer(request)) {
      return json(403, { error: 'Forbidden origin' }, request);
    }

    // 3) API key auth
    if (!verifyApiKey(request)) {
      return json(401, { error: 'Unauthorized' }, request);
    }

    const number = new URL(request.url).searchParams.get('number') || '';
    if (!number) {
      return json(400, { error: 'Phone number is required' }, request);
    }

    // Example minimal query (adapt to your schema)
    const db = getDatabase();
    const rows = await db`
      SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude
      FROM telkomsel
      WHERE prefix IS NOT NULL
      ORDER BY LENGTH(prefix::text) DESC, prefix ASC
      LIMIT 1
    `;

    return json(200, { ok: true, count: Array.isArray(rows) ? rows.length : 0 }, request);
  } catch (err) {
    console.error('HLR GET error:', err);
    return json(500, { error: 'Internal server error' }, request);
  }
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, { status: 200, headers: {
    'Access-Control-Allow-Origin': request.headers.get('origin') || 'https://www.alatlacak.com',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-API-Key',
  }});
}


