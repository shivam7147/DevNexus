import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;

let upstashLimiter: Ratelimit | null = null;
const memoryStore = new Map<string, number[]>();

function getUpstashLimiter(): Ratelimit | null {
  if (upstashLimiter) return upstashLimiter;

  if (
    process.env.UPSTASH_REDIS_REST_URL &&
    process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    upstashLimiter = new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(MAX_REQUESTS, "1 m"),
    });
    return upstashLimiter;
  }

  return null;
}

function checkInMemoryRateLimit(identifier: string): { success: boolean } {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  const timestamps = (memoryStore.get(identifier) || []).filter(
    (ts) => ts > windowStart,
  );

  if (timestamps.length >= MAX_REQUESTS) {
    memoryStore.set(identifier, timestamps);
    return { success: false };
  }

  timestamps.push(now);
  memoryStore.set(identifier, timestamps);
  return { success: true };
}

export const checkRateLimit = async (
  identifier: string,
): Promise<{ success: boolean }> => {
  const limiter = getUpstashLimiter();
  if (limiter) {
    return limiter.limit(identifier);
  }
  return checkInMemoryRateLimit(identifier);
};
