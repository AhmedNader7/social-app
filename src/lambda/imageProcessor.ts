import {
  S3Client,
  GetObjectCommand,
  PutObjectCommand,
} from "@aws-sdk/client-s3";
import type { S3Event, S3Handler } from "aws-lambda";
import { Readable } from "stream";

const s3 = new S3Client({ region: process.env.AWS_REGION });

const streamToBuffer = async (stream: Readable): Promise<Buffer> => {
  const chunks: Buffer[] = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
};

export const handler: S3Handler = async (event: S3Event): Promise<void> => {
  for (const record of event.Records) {
    const bucket = record.s3.bucket.name;
    const key = decodeURIComponent(record.s3.object.key.replace(/\+/g, " "));

    console.log(`Processing file: ${key} from bucket: ${bucket}`);

    const getCommand = new GetObjectCommand({ Bucket: bucket, Key: key });

    try {
      const response = await s3.send(getCommand);

      if (!response.Body || !(response.Body instanceof Readable)) {
        console.error("Invalid response body");
        continue;
      }

      const imageBuffer = await streamToBuffer(response.Body);

      // Placeholder: in a real app you'd use sharp or similar to resize/transform
      console.log(
        `Image loaded: ${imageBuffer.length} bytes, type: ${response.ContentType}`,
      );

      const processedKey = `processed/${key.split("/").pop()}`;

      const putCommand = new PutObjectCommand({
        Bucket: bucket,
        Key: processedKey,
        Body: imageBuffer,
        ContentType: response.ContentType,
      });

      await s3.send(putCommand);
      console.log(`Processed image saved to: ${processedKey}`);
    } catch (error) {
      console.error(`Error processing ${key}:`, error);
      throw error;
    }
  }
};
