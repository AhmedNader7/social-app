import { createClient } from "redis";
import { AppError } from "../utils/AppError";

type RedisClient = ReturnType<typeof createClient>;

let client: RedisClient | null = null;
let listenersRegistered = false;

const registerConnectionListeners = (redisClient: RedisClient) => {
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

const createRedisClient = (): RedisClient => {
  const redisUrl = process.env.REDIS_URL;
  if (!redisUrl) {
    throw new AppError("REDIS_URL is not set", 500, "MISSING_REDIS_URL");
  }

  const redisClient = createClient({ url: redisUrl });
  registerConnectionListeners(redisClient);

  return redisClient;
};

export const getRedisClient = (): RedisClient => {
  if (!client) {
    client = createRedisClient();
  }

  return client;
};

export const connectRedis = async (): Promise<void> => {
  const redisClient = getRedisClient();

  if (redisClient.isOpen) {
    return;
  }

  try {
    await redisClient.connect();
  } catch (error: unknown) {
    throw new AppError(
      "Failed to connect to Redis",
      500,
      "REDIS_CONNECTION_FAILED",
    );
  }
};
