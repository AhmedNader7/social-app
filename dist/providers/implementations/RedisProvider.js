"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisProvider = void 0;
const AppError_1 = require("../../utils/AppError");
const redis_1 = require("../../config/redis");
class RedisProvider {
    client = (0, redis_1.getRedisClient)();
    async get(key) {
        try {
            const value = await this.client.get(key);
            if (value === null) {
                return null;
            }
            try {
                return JSON.parse(value);
            }
            catch {
                return value;
            }
        }
        catch (error) {
            throw new AppError_1.AppError("Failed to read cache", 500, "CACHE_GET_FAILED");
        }
    }
    async set(key, value, ttlSeconds) {
        try {
            const payload = JSON.stringify(value);
            if (typeof ttlSeconds === "number") {
                await this.client.set(key, payload, { EX: ttlSeconds });
                return;
            }
            await this.client.set(key, payload);
        }
        catch (error) {
            throw new AppError_1.AppError("Failed to write cache", 500, "CACHE_SET_FAILED");
        }
    }
    async invalidate(key) {
        try {
            await this.client.del(key);
        }
        catch (error) {
            throw new AppError_1.AppError("Failed to invalidate cache", 500, "CACHE_INVALIDATE_FAILED");
        }
    }
}
exports.RedisProvider = RedisProvider;
//# sourceMappingURL=RedisProvider.js.map