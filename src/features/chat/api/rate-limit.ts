// Best-effort process-local protection. Not a distributed quota across Vercel instances.
const WINDOW = 60_000;
const buckets = new Map<string, { count: number; reset: number }>();
let total = { count: 0, reset: 0 };
export function allowChatRequest(identity: string, now = Date.now()) {
  if (now >= total.reset) total = { count: 0, reset: now + WINDOW };
  for (const [key, entry] of buckets)
    if (now >= entry.reset) buckets.delete(key);
  const bucket = buckets.get(identity) ?? { count: 0, reset: now + WINDOW };
  if (bucket.count >= 10 || total.count >= 60) return false;
  bucket.count++;
  total.count++;
  buckets.set(identity, bucket);
  return true;
}
