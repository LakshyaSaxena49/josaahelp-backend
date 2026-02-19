import { redis } from "../lib/redis";

/**
 * Get cached value by key
 */
export async function redisGet<T>(key: string): Promise<T | null> {
    try {
        const val = await redis.get(key);
        return val ? (JSON.parse(val) as T) : null;
    } catch (err) {
        console.error("Redis GET error:", err);
        return null; // fail gracefully
    }
}

/**
 * Set cache with TTL (seconds)
 */
export async function redisSet(
    key: string,
    value: unknown,
    ttlSeconds: number
) {
    try {
        await redis.set(key, JSON.stringify(value), "EX", ttlSeconds);
    } catch (err) {
        console.error("Redis SET error:", err);
    }
}

/**
 * Delete all keys matching a prefix
 * Used after Excel imports / admin updates
 *
 * Example prefixes:
 *  - rankTable
 *  - rankPredictor
 *  - collegeTrends
 */
export async function redisDelByPrefix(prefix: string) {
    try {
        let cursor = "0";

        do {
            const [nextCursor, keys] = await redis.scan(
                cursor,
                "MATCH",
                `${prefix}*`,
                "COUNT",
                500
            );

            cursor = nextCursor;

            if (keys.length > 0) {
                await redis.del(...keys);
            }
        } while (cursor !== "0");
    } catch (err) {
        console.error("Redis DEL by prefix error:", err);
    }
}
