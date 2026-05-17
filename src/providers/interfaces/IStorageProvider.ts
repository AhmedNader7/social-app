import type { Readable } from "stream";

export type UploadFileInput = {
  key: string;
  body: Buffer;
  contentType?: string;
  contentLength?: number;
};

export type PresignedUploadInput = {
  key: string;
  contentType: string;
  expiresInSeconds?: number;
};

export type MultipartUploadInput = {
  key: string;
  body: Buffer | Uint8Array | Readable;
  contentType?: string;
  contentLength?: number;
  partSize?: number;
  queueSize?: number;
};

export type StorageFile = {
  body: Readable;
  contentType?: string;
  contentLength?: number;
};

export interface IStorageProvider {
  uploadFile(input: UploadFileInput): Promise<void>;
  uploadLargeFile(input: MultipartUploadInput): Promise<void>;
  deleteFile(key: string): Promise<void>;
  getFile(key: string): Promise<StorageFile>;
  getSignedUrl(key: string, expiresInSeconds?: number): Promise<string>;
  getPresignedUploadUrl(input: PresignedUploadInput): Promise<string>;
}
