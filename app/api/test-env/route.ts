import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Simple test endpoint without API key requirement
  return NextResponse.json({
    NODE_ENV: process.env.NODE_ENV,
    API_SECRET_KEY: process.env.API_SECRET_KEY ? 'Set' : 'Not set',
    NEXT_PUBLIC_API_SECRET_KEY: process.env.NEXT_PUBLIC_API_SECRET_KEY ? 'Set' : 'Not set',
    DATABASE_URL: process.env.DATABASE_URL ? 'Set' : 'Not set',
    timestamp: new Date().toISOString(),
    hostname: request.headers.get('host'),
    userAgent: request.headers.get('user-agent')
  });
}
