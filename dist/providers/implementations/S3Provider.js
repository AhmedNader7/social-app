"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.S3Provider = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const lib_storage_1 = require("@aws-sdk/lib-storage");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
const zod_1 = require("zod");
const stream_1 = require("stream");
const AppError_1 = require("../../utils/AppError");
const s3EnvSchema = zod_1.z.object({
    AWS_REGION: zod_1.z.string().min(1),
    AWS_ACCESS_KEY_ID: zod_1.z.string().min(1),
    AWS_SECRET_ACCESS_KEY: zod_1.z.string().min(1),
    AWS_S3_BUCKET: zod_1.z.string().min(1),
    AWS_S3_ENDPOINT: zod_1.z.string().optional(),
    AWS_S3_FORCE_PATH_STYLE: zod_1.z.string().optional(),
});
class S3Provider {
    config;
    constructor() {
        this.config = this.createConfig();
    }
    async uploadFile(input) {
        const command = new client_s3_1.PutObjectCommand({
            Bucket: this.config.bucket,
            Key: input.key,
            Body: input.body,
            ContentType: input.contentType,
            ContentLength: input.contentLength,
        });
        try {
            await this.config.client.send(command);
        }
        catch (error) {
            throw new AppError_1.AppError("Failed to upload file", 500, "S3_UPLOAD_FAILED");
        }
    }
    async uploadLargeFile(input) {
        const upload = new lib_storage_1.Upload({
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
        }
        catch (error) {
            throw new AppError_1.AppError("Failed to upload large file", 500, "S3_MULTIPART_UPLOAD_FAILED");
        }
    }
    async deleteFile(key) {
        const command = new client_s3_1.DeleteObjectCommand({
            Bucket: this.config.bucket,
            Key: key,
        });
        try {
            await this.config.client.send(command);
        }
        catch (error) {
            throw new AppError_1.AppError("Failed to delete file", 500, "S3_DELETE_FAILED");
        }
    }
    async getFile(key) {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: this.config.bucket,
            Key: key,
        });
        try {
            const response = await this.config.client.send(command);
            const body = response.Body;
            if (!body || !(body instanceof stream_1.Readable)) {
                throw new AppError_1.AppError("File body is not readable", 500, "S3_INVALID_BODY");
            }
            return {
                body,
                contentType: response.ContentType,
                contentLength: response.ContentLength,
            };
        }
        catch (error) {
            throw new AppError_1.AppError("Failed to get file", 404, "S3_GET_FAILED");
        }
    }
    async getSignedUrl(key, expiresInSeconds = 900) {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: this.config.bucket,
            Key: key,
        });
        try {
            return await (0, s3_request_presigner_1.getSignedUrl)(this.config.client, command, {
                expiresIn: expiresInSeconds,
            });
        }
        catch (error) {
            throw new AppError_1.AppError("Failed to generate signed URL", 500, "S3_SIGNED_URL_FAILED");
        }
    }
    async getPresignedUploadUrl(input) {
        const command = new client_s3_1.PutObjectCommand({
            Bucket: this.config.bucket,
            Key: input.key,
            ContentType: input.contentType,
        });
        try {
            return await (0, s3_request_presigner_1.getSignedUrl)(this.config.client, command, {
                expiresIn: input.expiresInSeconds ?? 900,
            });
        }
        catch (error) {
            throw new AppError_1.AppError("Failed to generate upload URL", 500, "S3_PRESIGNED_UPLOAD_FAILED");
        }
    }
    createConfig() {
        const env = this.getEnv();
        const clientConfig = {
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
            client: new client_s3_1.S3Client(clientConfig),
            bucket: env.AWS_S3_BUCKET,
        };
    }
    getEnv() {
        const parsed = s3EnvSchema.safeParse(process.env);
        if (!parsed.success) {
            throw new AppError_1.AppError("S3 configuration is missing", 500, "S3_CONFIG_MISSING");
        }
        return parsed.data;
    }
}
exports.S3Provider = S3Provider;
//# sourceMappingURL=S3Provider.js.map