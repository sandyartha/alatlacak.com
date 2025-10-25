import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';
import React from 'react';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const title = searchParams.get('title') || 'AlatLacak.com';
    
    // Decode URL encoded title
    const decodedTitle = decodeURIComponent(title);
    
    return new ImageResponse(
      React.createElement('div', {
        style: {
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: '#ffffff',
          position: 'relative',
          padding: '80px',
          fontFamily: 'Inter, system-ui, sans-serif',
        }
      }, [
        // Header with logo and title
        React.createElement('div', {
          style: {
            display: 'flex',
            alignItems: 'center',
            marginBottom: '40px',
          }
        }, [
          // Logo
          React.createElement('div', {
            style: {
              width: '80px',
              height: '80px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '24px',
              boxShadow: '0 8px 32px rgba(59, 130, 246, 0.3)',
            }
          }, [
            React.createElement('div', {
              style: {
                fontSize: '32px',
                fontWeight: 'bold',
                color: 'white',
              }
            }, 'AL')
          ]),
          // Title and subtitle
          React.createElement('div', {
            style: {
              flex: 1,
            }
          }, [
            React.createElement('div', {
              style: {
                fontSize: '48px',
                fontWeight: 'bold',
                color: '#1f2937',
                lineHeight: '1.2',
                marginBottom: '12px',
              }
            }, decodedTitle),
            React.createElement('div', {
              style: {
                fontSize: '20px',
                color: '#6b7280',
                fontWeight: '400',
              }
            }, 'alatlacak.com')
          ])
        ]),
        // Description
        React.createElement('div', {
          style: {
            fontSize: '24px',
            color: '#374151',
            lineHeight: '1.5',
            marginBottom: '40px',
            maxWidth: '800px',
          }
        }, 'Cek lokasi nomor HP berdasarkan HLR lookup Indonesia. Lacak asal operator dan wilayah registrasi kartu SIM dengan mudah.'),
        // Features
        React.createElement('div', {
          style: {
            display: 'flex',
            gap: '32px',
            marginBottom: '40px',
          }
        }, [
          React.createElement('div', {
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '18px',
              color: '#4b5563',
            }
          }, [
            React.createElement('div', {
              style: {
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#10b981',
              }
            }),
            'Semua Operator'
          ]),
          React.createElement('div', {
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '18px',
              color: '#4b5563',
            }
          }, [
            React.createElement('div', {
              style: {
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#3b82f6',
              }
            }),
            'Real-time Data'
          ]),
          React.createElement('div', {
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '18px',
              color: '#4b5563',
            }
          }, [
            React.createElement('div', {
              style: {
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#f59e0b',
              }
            }),
            'Gratis'
          ])
        ]),
        // Footer
        React.createElement('div', {
          style: {
            position: 'absolute',
            bottom: '40px',
            right: '40px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '16px',
            color: '#9ca3af',
          }
        }, [
          React.createElement('div', {
            style: {
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              background: '#10b981',
            }
          }),
          'HLR Lookup Indonesia'
        ])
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
