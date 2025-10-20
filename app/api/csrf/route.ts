import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function GET(request: NextRequest) {
  // Only allow from same origin
  const origin = request.headers.get('origin');
  const allowedOrigins = [
    'https://www.alatlacak.com',
    'https://alatlacak.com',
    'http://localhost:3000',
    'http://localhost:3001'
  ];
  
  if (!origin || !allowedOrigins.includes(origin)) {
    return NextResponse.json({ error: 'Access denied' }, { status: 403 });
  }
  
  // Generate CSRF token
  const csrfToken = crypto.randomBytes(32).toString('hex');
  const sessionToken = crypto.randomBytes(16).toString('hex');
  
  return NextResponse.json({
    csrfToken,
    sessionToken,
    expires: Date.now() + (60 * 60 * 1000) // 1 hour
  }, {
    headers: {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'Pragma': 'no-cache'
    }
  });
}

export async function OPTIONS(request: NextRequest) {
  const origin = request.headers.get('origin');
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': origin || '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
