interface TurnstileResponse {
  success: boolean;
  challenge_ts?: string;
  hostname?: string;
  'error-codes'?: string[];
  action?: string;
  cdata?: string;
}

export async function verifyCaptcha(token: string): Promise<boolean> {
  const isProduction = process.env.NODE_ENV === 'production';
  
  // Check if we have the required environment variables
  if (!process.env.TURNSTILE_SECRET_KEY) {
    if (isProduction) {
      console.error('TURNSTILE_SECRET_KEY not set in production!');
      return false;
    } else {
      console.log('Development mode: TURNSTILE_SECRET_KEY not set, skipping verification');
      return true;
    }
  }
  
  // In development mode, accept dev token
  if (!isProduction && token === 'dev-token') {
    console.log('Development mode: Accepting dev token');
    return true;
  }

  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        secret: process.env.TURNSTILE_SECRET_KEY,
        response: token,
      }),
    });

    const data: TurnstileResponse = await response.json();
    return data.success;
  } catch (error) {
    console.error('Turnstile verification failed:', error);
    return false;
  }
}

export function generateTurnstileScript(siteKey: string): string {
  return `
    <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
    <script>
      window.onloadTurnstileCallback = function() {
        window.turnstile.render('#turnstile-container', {
          sitekey: '${siteKey}',
          theme: 'light',
          size: 'normal',
          callback: function(token) {
            window.turnstileToken = token;
          },
          'expired-callback': function() {
            window.turnstileToken = null;
          },
          'error-callback': function() {
            window.turnstileToken = null;
          }
        });
      };
    </script>
  `;
}
