import { AppError } from "../../utils/AppError";
import { getRedisClient } from "../../config/redis";
import type { ICacheProvider } from "../interfaces/ICacheProvider";

export class RedisProvider implements ICacheProvider {
  private readonly client = getRedisClient();

  async get<T>(key: string): Promise<T | null> {
    try {
      const value = await this.client.get(key);
      if (value === null) {
        return null;
      }

      try {
        return JSON.parse(value) as T;
      } catch {
        return value as unknown as T;
      }
    } catch (error) {
      throw new AppError("Failed to read cache", 500, "CACHE_GET_FAILED");
    }
  }

  async set<T>(key: string, value: T, ttlSeconds?: number): Promise<void> {
    try {
      const payload = JSON.stringify(value);

      if (typeof ttlSeconds === "number") {
        await this.client.set(key, payload, { EX: ttlSeconds });
        return;
      }

      await this.client.set(key, payload);
    } catch (error) {
      throw new AppError("Failed to write cache", 500, "CACHE_SET_FAILED");
    }
  }

  async invalidate(key: string): Promise<void> {
    try {
      await this.client.del(key);
    } catch (error) {
      throw new AppError(
        "Failed to invalidate cache",
        500,
        "CACHE_INVALIDATE_FAILED",
      );
    }
  }
}
