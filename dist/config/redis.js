"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectRedis = exports.getRedisClient = void 0;
const redis_1 = require("redis");
const AppError_1 = require("../utils/AppError");
let client = null;
let listenersRegistered = false;
const registerConnectionListeners = (redisClient) => {
    if (listenersRegistered) {
        return;
    }
    listenersRegistered = true;
    redisClient.on("connect", () => {
        console.log("Redis connecting");
    });
    redisClient.on("ready", () => {
        console.log("Redis ready");
    });
    redisClient.on("end", () => {
        console.log("Redis disconnected");
    });
    redisClient.on("error", (error) => {
        console.error("Redis error:", error);
    });
};
const createRedisClient = () => {
    const redisUrl = process.env.REDIS_URL;
    if (!redisUrl) {
        throw new AppError_1.AppError("REDIS_URL is not set", 500, "MISSING_REDIS_URL");
    }
    const redisClient = (0, redis_1.createClient)({ url: redisUrl });
    registerConnectionListeners(redisClient);
    return redisClient;
};
const getRedisClient = () => {
    if (!client) {
        client = createRedisClient();
    }
    return client;
};
exports.getRedisClient = getRedisClient;
const connectRedis = async () => {
    const redisClient = (0, exports.getRedisClient)();
    if (redisClient.isOpen) {
        return;
    }
    try {
        await redisClient.connect();
    }
    catch (error) {
        throw new AppError_1.AppError("Failed to connect to Redis", 500, "REDIS_CONNECTION_FAILED");
    }
};
exports.connectRedis = connectRedis;
//# sourceMappingURL=redis.js.map