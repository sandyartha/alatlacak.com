import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
  keyGenerator?: (request: Request) => string;
}

const defaultConfig: RateLimitConfig = {
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 10, // 10 requests per minute
  keyGenerator: (request: Request) => {
    // Get IP from various headers (Vercel, Cloudflare, etc.)
    const forwarded = request.headers.get('x-forwarded-for');
    const realIp = request.headers.get('x-real-ip');
    const cfConnectingIp = request.headers.get('cf-connecting-ip');
    
    return forwarded?.split(',')[0] || realIp || cfConnectingIp || 'unknown';
  }
};

export async function checkRateLimit(
  request: Request, 
  config: Partial<RateLimitConfig> = {}
): Promise<{ allowed: boolean; remaining: number; resetTime: number }> {
  const finalConfig = { ...defaultConfig, ...config };
  const key = finalConfig.keyGenerator!(request);
  const now = Date.now();
  const windowStart = now - finalConfig.windowMs;

  try {
    // Create rate_limit table if it doesn't exist
    await sql`
      CREATE TABLE IF NOT EXISTS rate_limit (
        id SERIAL PRIMARY KEY,
        ip_address VARCHAR(45) NOT NULL,
        request_count INTEGER DEFAULT 1,
        window_start BIGINT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(ip_address, window_start)
      )
    `;

    // Clean up old entries
    await sql`
      DELETE FROM rate_limit 
      WHERE window_start < ${windowStart}
    `;

    // Get current count for this IP in current window
    const result = await sql`
      SELECT request_count 
      FROM rate_limit 
      WHERE ip_address = ${key} AND window_start >= ${windowStart}
      LIMIT 1
    `;

    const currentCount = result[0]?.request_count || 0;

    if (currentCount >= finalConfig.maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        resetTime: windowStart + finalConfig.windowMs
      };
    }

    // Increment or insert
    await sql`
      INSERT INTO rate_limit (ip_address, request_count, window_start)
      VALUES (${key}, 1, ${windowStart})
      ON CONFLICT (ip_address, window_start)
      DO UPDATE SET request_count = rate_limit.request_count + 1
    `;

    return {
      allowed: true,
      remaining: finalConfig.maxRequests - currentCount - 1,
      resetTime: windowStart + finalConfig.windowMs
    };

  } catch (error) {
    console.error('Rate limit check failed:', error);
    // Fail open - allow request if rate limiting fails
    return {
      allowed: true,
      remaining: finalConfig.maxRequests,
      resetTime: now + finalConfig.windowMs
    };
  }
}
