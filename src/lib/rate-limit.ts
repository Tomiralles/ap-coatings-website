import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

// Initialize rate limiter (only if Redis credentials are available)
let ratelimit: Ratelimit | null = null;

if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
  const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  });

  // 20 messages per minute per user
  ratelimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(20, '1 m'),
    analytics: true,
    prefix: 'whatsapp',
  });
}

export async function checkRateLimit(waId: string): Promise<boolean> {
  if (!ratelimit) {
    // No rate limiting configured - allow all
    return true;
  }

  try {
    const { success } = await ratelimit.limit(waId);
    return success;
  } catch (error) {
    console.error('Rate limit check error:', error);
    // Fail open - don't block on rate limit errors
    return true;
  }
}
