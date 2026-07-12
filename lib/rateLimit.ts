/**
 * Rate limiting in-memory, per instanță de server. Suficient ca protecție de bază
 * împotriva trimiterilor repetate accidentale sau a spam-ului simplu. Nu este
 * distribuit — pe o platformă serverless cu mai multe instanțe, limita se aplică
 * per instanță, nu global. Pentru o limitare strictă la scară mare, ar trebui
 * înlocuit cu un serviciu dedicat (ex: Upstash Ratelimit).
 */
const hits = new Map<string, { count: number; resetAt: number }>();

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  if (entry.count > MAX_REQUESTS) return true;
  return false;
}
