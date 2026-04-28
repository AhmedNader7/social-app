"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisService = exports.RedisService = void 0;
const redis_1 = require("../config/redis");
const AppError_1 = require("../utils/AppError");
const DEFAULT_TTL_SECONDS = 300;
class RedisService {
    getClient() {
        const client = (0, redis_1.getRedisClient)();
        if (!client.isOpen) {
            throw new AppError_1.AppError("Redis client is not connected", 500, "REDIS_NOT_CONNECTED");
        }
        return client;
    }
    buildOtpKey(email, purpose) {
        return `otp:${purpose}:${email.toLowerCase()}`;
    }
    async setOtp(email, otp, purpose, ttlSeconds = DEFAULT_TTL_SECONDS) {
        const client = this.getClient();
        await client.set(this.buildOtpKey(email, purpose), otp, {
            EX: ttlSeconds,
        });
    }
    async getOtp(email, purpose) {
        const client = this.getClient();
        return client.get(this.buildOtpKey(email, purpose));
    }
    async deleteOtp(email, purpose) {
        const client = this.getClient();
        await client.del(this.buildOtpKey(email, purpose));
    }
}
exports.RedisService = RedisService;
exports.redisService = new RedisService();
//# sourceMappingURL=RedisService.js.map