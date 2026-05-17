import { Types } from "mongoose";
import { z } from "zod";
import { container } from "../core/container";
import { TOKENS } from "../core/tokens";
import type { IStorageProvider } from "../providers/interfaces/IStorageProvider";
import { AppError } from "../utils/AppError";

const contentTypeSchema = z
  .string()
  .regex(/^image\/(jpeg|png|webp)$/i, "Unsupported image type");

const toExtension = (contentType: string): string => {
  if (contentType.toLowerCase() === "image/png") {
    return "png";
  }

  if (contentType.toLowerCase() === "image/webp") {
    return "webp";
  }

  return "jpg";
};

export type PresignedProfileUpload = {
  key: string;
  url: string;
  expiresInSeconds: number;
};

export class AssetService {
  private readonly storageProvider: IStorageProvider;

  constructor(storageProvider = container.resolve(TOKENS.storageProvider)) {
    this.storageProvider = storageProvider;
  }

  async createProfileUploadUrl(
    userId: string,
    contentType: string,
  ): Promise<PresignedProfileUpload> {
    if (!Types.ObjectId.isValid(userId)) {
      throw new AppError("Invalid user id", 400, "INVALID_ID");
    }

    const parsed = contentTypeSchema.safeParse(contentType);
    if (!parsed.success) {
      throw new AppError("Unsupported image type", 400, "INVALID_CONTENT_TYPE");
    }

    const extension = toExtension(parsed.data);
    const key = `profiles/${userId}/${Date.now()}.${extension}`;
    const expiresInSeconds = 900;

    const url = await this.storageProvider.getPresignedUploadUrl({
      key,
      contentType: parsed.data,
      expiresInSeconds,
    });

    return { key, url, expiresInSeconds };
  }

  async uploadLargeProfileImage(
    userId: string,
    body: Buffer,
    contentType: string,
  ): Promise<{ key: string }> {
    if (!Types.ObjectId.isValid(userId)) {
      throw new AppError("Invalid user id", 400, "INVALID_ID");
    }

    const parsed = contentTypeSchema.safeParse(contentType);
    if (!parsed.success) {
      throw new AppError("Unsupported image type", 400, "INVALID_CONTENT_TYPE");
    }

    const extension = toExtension(parsed.data);
    const key = `profiles/${userId}/${Date.now()}.${extension}`;

    await this.storageProvider.uploadLargeFile({
      key,
      body,
      contentType: parsed.data,
    });

    return { key };
  }
}

export const assetService = new AssetService();
