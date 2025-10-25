import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';
import React from 'react';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const url = searchParams.get('url') || '';
    
    // Convert URL slug to readable title
    let pageTitle = 'AlatLacak.com';
    if (url && url.startsWith('/blog/')) {
      const slug = url.split('/blog/')[1];
      // Convert slug to readable title
      pageTitle = slug.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' ');
    }
    
    return new ImageResponse(
      React.createElement('div', {
        style: {
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
          color: 'white',
          fontFamily: 'Inter, system-ui, sans-serif',
          padding: '60px',
        }
      }, [
        React.createElement('div', {
          style: {
            fontSize: '72px',
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: '20px',
            textShadow: '0 4px 8px rgba(0,0,0,0.3)',
          }
        }, pageTitle),
        React.createElement('div', {
          style: {
            fontSize: '24px',
            textAlign: 'center',
            opacity: '0.9',
            textShadow: '0 2px 4px rgba(0,0,0,0.2)',
          }
        }, 'alatlacak.com — cek HLR lookup Indonesia')
      ]),
      {
        width: 1200,
        height: 630,
        headers: {
          'Cache-Control': 'public, max-age=31536000, immutable',
          'Content-Type': 'image/png',
        },
      }
    );
  } catch (error) {
    console.error('Error generating OG image:', error);
    
    // Fallback image
    return new ImageResponse(
      React.createElement('div', {
        style: {
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#ffffff',
          color: '#1f2937',
          fontSize: '48px',
          fontWeight: 'bold',
        }
      }, 'AlatLacak.com'),
      {
        width: 1200,
        height: 630,
        headers: {
          'Cache-Control': 'public, max-age=3600',
          'Content-Type': 'image/png',
        },
      }
    );
  }
}
