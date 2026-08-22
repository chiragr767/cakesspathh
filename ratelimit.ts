// Best-effort rate limiting for the password-protected endpoints.
// Note: this resets on cold start since it's in-memory, which is a known
// limitation of serverless functions. It still slows down casual brute
// force. For stronger protection at scale, move counters into the same
// KV store used for content (swap this module's internals only).

type Entry = { count: number; resetAt: number };
const attempts = new Map<string, Entry>();

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS = 10;

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || now > entry.resetAt) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_ATTEMPTS;
}
