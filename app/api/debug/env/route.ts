import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Only allow in development or with debug key
  const debugKey = request.nextUrl.searchParams.get('key');
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  if (!isDevelopment && debugKey !== 'debug123') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({
    NODE_ENV: process.env.NODE_ENV,
    DATABASE_URL: process.env.DATABASE_URL ? 'Set' : 'Not set',
    API_SECRET_KEY: process.env.API_SECRET_KEY ? 'Set' : 'Not set',
    NEXT_PUBLIC_API_SECRET_KEY: process.env.NEXT_PUBLIC_API_SECRET_KEY ? 'Set' : 'Not set',
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY ? 'Set' : 'Not set',
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ? 'Set' : 'Not set',
    timestamp: new Date().toISOString()
  });
}
