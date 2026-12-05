import { createHash } from "node:crypto";
import { MAX_REQUEST_BYTES } from "@/lib/validation/schemas";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 30;
const rateLimitStore = new Map<string, RateLimitEntry>();

function pruneExpiredEntries(now: number): void {
  if (rateLimitStore.size < 500) {
    return;
  }
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }
}

function getClientBucketKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const rawIdentifier =
    forwardedFor?.split(",")[0]?.trim() || realIp?.trim() || "local-client";

  // Hash client IP in memory so raw IP addresses are never stored directly.
  return createHash("sha256").update(rawIdentifier).digest("hex").slice(0, 16);
}

export function checkRateLimit(request: Request): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  pruneExpiredEntries(now);

  const key = getClientBucketKey(request);
  const existing = rateLimitStore.get(key);

  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(key, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((existing.resetAt - now) / 1000)
    );
    return { allowed: false, retryAfterSeconds };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimitStoreForTests(): void {
  rateLimitStore.clear();
}

export async function parseBoundedJsonBody(
  request: Request
): Promise<
  { ok: true; data: unknown } | { ok: false; status: number; error: string }
> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return {
      ok: false,
      status: 415,
      error: "Request Content-Type must be application/json.",
    };
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredBytes = Number(contentLengthHeader);
    if (Number.isFinite(declaredBytes) && declaredBytes > MAX_REQUEST_BYTES) {
      return {
        ok: false,
        status: 413,
        error: "Submitted payload exceeds the maximum allowed size.",
      };
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return {
      ok: false,
      status: 400,
      error: "Could not read the request body.",
    };
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_REQUEST_BYTES) {
    return {
      ok: false,
      status: 413,
      error: "Submitted payload exceeds the maximum allowed size.",
    };
  }

  try {
    return { ok: true, data: JSON.parse(rawBody) as unknown };
  } catch {
    return {
      ok: false,
      status: 400,
      error: "Invalid JSON payload.",
    };
  }
}
