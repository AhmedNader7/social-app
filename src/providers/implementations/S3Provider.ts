import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
  type S3ClientConfig,
} from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { z } from "zod";
import { Readable } from "stream";
import { AppError } from "../../utils/AppError";
import type {
  IStorageProvider,
  MultipartUploadInput,
  PresignedUploadInput,
  StorageFile,
  UploadFileInput,
} from "../interfaces/IStorageProvider";

const s3EnvSchema = z.object({
  AWS_REGION: z.string().min(1),
  AWS_ACCESS_KEY_ID: z.string().min(1),
  AWS_SECRET_ACCESS_KEY: z.string().min(1),
  AWS_S3_BUCKET: z.string().min(1),
  AWS_S3_ENDPOINT: z.string().optional(),
  AWS_S3_FORCE_PATH_STYLE: z.string().optional(),
});

type S3Env = z.infer<typeof s3EnvSchema>;

type S3Config = {
  client: S3Client;
  bucket: string;
};

export class S3Provider implements IStorageProvider {
  private readonly config: S3Config;

  constructor() {
    this.config = this.createConfig();
  }

  async uploadFile(input: UploadFileInput): Promise<void> {
    const command = new PutObjectCommand({
      Bucket: this.config.bucket,
      Key: input.key,
      Body: input.body,
      ContentType: input.contentType,
      ContentLength: input.contentLength,
    });

    try {
      await this.config.client.send(command);
    } catch (error) {
      throw new AppError("Failed to upload file", 500, "S3_UPLOAD_FAILED");
    }
  }

  async uploadLargeFile(input: MultipartUploadInput): Promise<void> {
    const upload = new Upload({
      client: this.config.client,
      params: {
        Bucket: this.config.bucket,
        Key: input.key,
        Body: input.body,
        ContentType: input.contentType,
        ContentLength: input.contentLength,
      },
      queueSize: input.queueSize ?? 4,
      partSize: input.partSize ?? 10 * 1024 * 1024,
      leavePartsOnError: false,
    });

    try {
      await upload.done();
    } catch (error) {
      throw new AppError(
        "Failed to upload large file",
        500,
        "S3_MULTIPART_UPLOAD_FAILED",
      );
    }
  }

  async deleteFile(key: string): Promise<void> {
    const command = new DeleteObjectCommand({
      Bucket: this.config.bucket,
      Key: key,
    });

    try {
      await this.config.client.send(command);
    } catch (error) {
      throw new AppError("Failed to delete file", 500, "S3_DELETE_FAILED");
    }
  }

  async getFile(key: string): Promise<StorageFile> {
    const command = new GetObjectCommand({
      Bucket: this.config.bucket,
      Key: key,
    });

    try {
      const response = await this.config.client.send(command);
      const body = response.Body;

      if (!body || !(body instanceof Readable)) {
        throw new AppError("File body is not readable", 500, "S3_INVALID_BODY");
      }

      return {
        body,
        contentType: response.ContentType,
        contentLength: response.ContentLength,
      };
    } catch (error) {
      throw new AppError("Failed to get file", 404, "S3_GET_FAILED");
    }
  }

  async getSignedUrl(key: string, expiresInSeconds = 900): Promise<string> {
    const command = new GetObjectCommand({
      Bucket: this.config.bucket,
      Key: key,
    });

    try {
      return await getSignedUrl(this.config.client, command, {
        expiresIn: expiresInSeconds,
      });
    } catch (error) {
      throw new AppError(
        "Failed to generate signed URL",
        500,
        "S3_SIGNED_URL_FAILED",
      );
    }
  }

  async getPresignedUploadUrl(input: PresignedUploadInput): Promise<string> {
    const command = new PutObjectCommand({
      Bucket: this.config.bucket,
      Key: input.key,
      ContentType: input.contentType,
    });

    try {
      return await getSignedUrl(this.config.client, command, {
        expiresIn: input.expiresInSeconds ?? 900,
      });
    } catch (error) {
      throw new AppError(
        "Failed to generate upload URL",
        500,
        "S3_PRESIGNED_UPLOAD_FAILED",
      );
    }
  }

  private createConfig(): S3Config {
    const env = this.getEnv();
    const clientConfig: S3ClientConfig = {
      region: env.AWS_REGION,
      credentials: {
        accessKeyId: env.AWS_ACCESS_KEY_ID,
        secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
      },
    };

    if (env.AWS_S3_ENDPOINT) {
      clientConfig.endpoint = env.AWS_S3_ENDPOINT;
    }

    if (env.AWS_S3_FORCE_PATH_STYLE) {
      clientConfig.forcePathStyle = env.AWS_S3_FORCE_PATH_STYLE === "true";
    }

    return {
      client: new S3Client(clientConfig),
      bucket: env.AWS_S3_BUCKET,
    };
  }

  private getEnv(): S3Env {
    const parsed = s3EnvSchema.safeParse(process.env);
    if (!parsed.success) {
      throw new AppError(
        "S3 configuration is missing",
        500,
        "S3_CONFIG_MISSING",
      );
    }

    return parsed.data;
  }
}
