import crypto from "crypto";
import { Timestamp } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebaseAdmin";

const COLLECTION = "_rate_limits";

// Local fallback when Firebase Admin is unavailable (e.g. offline dev)
const memoryBuckets = new Map<string, number[]>();

function checkMemoryLimit(
  docId: string,
  maxAttempts: number,
  windowMs: number
): boolean {
  const now = Date.now();
  if (memoryBuckets.size > 500) {
    for (const [k, list] of memoryBuckets.entries()) {
      const fresh = list.filter((ts) => now - ts < windowMs);
      if (fresh.length === 0) memoryBuckets.delete(k);
      else memoryBuckets.set(k, fresh);
    }
  }
  const list = (memoryBuckets.get(docId) ?? []).filter(
    (ts) => now - ts < windowMs
  );
  if (list.length >= maxAttempts) {
    memoryBuckets.set(docId, list);
    return true;
  }
  list.push(now);
  memoryBuckets.set(docId, list);
  return false;
}

function hashKey(namespace: string, identifier: string): string {
  return `${namespace}_${crypto
    .createHash("sha256")
    .update(`${namespace}:${identifier}`)
    .digest("hex")
    .slice(0, 40)}`;
}

/**
 * Distributed Firestore-backed sliding-window rate limiter for Vercel serverless
 * routes. Stores attempt timestamps in the server-only `_rate_limits` collection
 * (blocked from all client SDK access by Firestore default-deny rules).
 *
 * Returns `true` when the caller has exceeded `maxAttempts` within `windowMs`.
 */
export async function checkRateLimit(
  namespace: string,
  identifier: string,
  maxAttempts: number,
  windowMs: number
): Promise<boolean> {
  const docId = hashKey(namespace, identifier);
  const db = getAdminDb();

  if (!db) {
    return checkMemoryLimit(docId, maxAttempts, windowMs);
  }

  const ref = db.collection(COLLECTION).doc(docId);
  const now = Date.now();

  try {
    return await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      const rawAttempts = snap.exists ? snap.data()?.attempts : [];
      const fresh: number[] = Array.isArray(rawAttempts)
        ? rawAttempts.filter(
            (ts): ts is number =>
              typeof ts === "number" && now - ts < windowMs
          )
        : [];

      if (fresh.length >= maxAttempts) {
        return true;
      }

      fresh.push(now);
      tx.set(ref, {
        namespace,
        attempts: fresh,
        updatedAt: Timestamp.fromMillis(now),
        expiresAt: Timestamp.fromMillis(now + windowMs),
      });
      return false;
    });
  } catch (err) {
    console.error(`[rateLimit:${namespace}] Firestore transaction failed:`, err);
    return checkMemoryLimit(docId, maxAttempts, windowMs);
  }
}

export async function clearRateLimit(
  namespace: string,
  identifier: string
): Promise<void> {
  const docId = hashKey(namespace, identifier);
  memoryBuckets.delete(docId);

  const db = getAdminDb();
  if (!db) return;

  try {
    await db.collection(COLLECTION).doc(docId).delete();
  } catch {
    // Non-fatal cleanup failure
  }
}
