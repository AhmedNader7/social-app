import { getRedisClient } from "../config/redis";
import { AppError } from "../utils/AppError";

export type OtpPurpose = "verify" | "reset";

const DEFAULT_TTL_SECONDS = 300;

export class RedisService {
  private getClient() {
    const client = getRedisClient();
    if (!client.isOpen) {
      throw new AppError(
        "Redis client is not connected",
        500,
        "REDIS_NOT_CONNECTED",
      );
    }

    return client;
  }

  private buildOtpKey(email: string, purpose: OtpPurpose): string {
    return `otp:${purpose}:${email.toLowerCase()}`;
  }

  async setOtp(
    email: string,
    otp: string,
    purpose: OtpPurpose,
    ttlSeconds = DEFAULT_TTL_SECONDS,
  ): Promise<void> {
    const client = this.getClient();
    await client.set(this.buildOtpKey(email, purpose), otp, {
      EX: ttlSeconds,
    });
  }

  async getOtp(email: string, purpose: OtpPurpose): Promise<string | null> {
    const client = this.getClient();
    return client.get(this.buildOtpKey(email, purpose));
  }

  async deleteOtp(email: string, purpose: OtpPurpose): Promise<void> {
    const client = this.getClient();
    await client.del(this.buildOtpKey(email, purpose));
  }
}

export const redisService = new RedisService();
