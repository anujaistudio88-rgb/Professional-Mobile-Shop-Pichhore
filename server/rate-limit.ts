import { and, count, eq, gt, lt } from 'drizzle-orm';
import { db } from '../db/index.js';
import { rateEvents } from '../db/schema.js';
import { ApiError } from './errors.js';

const DAY_MS = 24 * 60 * 60 * 1000;

/** Counts this attempt and rejects it once `max` were made within the window. */
export async function limitRate(key: string, max: number, windowMinutes: number) {
  const now = Date.now();
  const since = new Date(now - windowMinutes * 60 * 1000);
  const [{ used }] = await db
    .select({ used: count() })
    .from(rateEvents)
    .where(and(eq(rateEvents.key, key), gt(rateEvents.createdAt, since)));
  if (used >= max) {
    throw new ApiError(
      'rate_limited',
      429,
      `Bahut baar try ho gaya — ${windowMinutes} minute baad phir try karo.`,
    );
  }
  await db.insert(rateEvents).values({ key });
  await db.delete(rateEvents).where(lt(rateEvents.createdAt, new Date(now - DAY_MS)));
}

export const clearRate = (key: string) => db.delete(rateEvents).where(eq(rateEvents.key, key));
