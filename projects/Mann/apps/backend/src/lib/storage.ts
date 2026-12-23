import fs from 'fs/promises';
import path from 'path';
import { createReadStream, existsSync } from 'fs';
import {
  S3Client,
  PutObjectCommand,
  HeadObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  CreateBucketCommand,
  HeadBucketCommand,
} from '@aws-sdk/client-s3';
import { config } from '../config';

let s3Client: S3Client | null = null;

function getS3Client(): S3Client {
  if (!s3Client) {
    s3Client = new S3Client({
      endpoint: config.s3.endpoint,
      region: config.s3.region,
      credentials: {
        accessKeyId: config.s3.accessKey,
        secretAccessKey: config.s3.secretKey,
      },
      forcePathStyle: true,
    });
  }
  return s3Client;
}

function localPath(key: string): string {
  return path.join(config.localStoragePath, key);
}

async function ensureBucket(): Promise<void> {
  const client = getS3Client();
  try {
    await client.send(new HeadBucketCommand({ Bucket: config.s3.bucket }));
  } catch {
    await client.send(new CreateBucketCommand({ Bucket: config.s3.bucket }));
  }
}

export async function ensureStorageReady(): Promise<void> {
  if (config.useLocalStorage) {
    await fs.mkdir(config.localStoragePath, { recursive: true });
    return;
  }
  await ensureBucket();
}

export async function putObject(
  key: string,
  body: Buffer,
  contentType: string,
): Promise<void> {
  if (config.useLocalStorage) {
    const filePath = localPath(key);
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, body);
    return;
  }

  await getS3Client().send(
    new PutObjectCommand({
      Bucket: config.s3.bucket,
      Key: key,
      Body: body,
      ContentType: contentType,
    }),
  );
}

export async function deleteObject(key: string): Promise<void> {
  if (config.useLocalStorage) {
    const filePath = localPath(key);
    if (existsSync(filePath)) await fs.unlink(filePath);
    return;
  }

  await getS3Client().send(
    new DeleteObjectCommand({ Bucket: config.s3.bucket, Key: key }),
  );
}

export async function headObject(key: string): Promise<number> {
  if (config.useLocalStorage) {
    const filePath = localPath(key);
    if (!existsSync(filePath)) throw new Error('Object not found');
    const stat = await fs.stat(filePath);
    return stat.size;
  }

  const result = await getS3Client().send(
    new HeadObjectCommand({ Bucket: config.s3.bucket, Key: key }),
  );
  return result.ContentLength ?? 0;
}

export async function getObjectRange(
  key: string,
  start: number,
  end: number,
): Promise<{ stream: NodeJS.ReadableStream; contentType: string }> {
  if (config.useLocalStorage) {
    const filePath = localPath(key);
    if (!existsSync(filePath)) throw new Error('Object not found');
    const stream = createReadStream(filePath, { start, end });
    return { stream, contentType: 'audio/mpeg' };
  }

  const result = await getS3Client().send(
    new GetObjectCommand({
      Bucket: config.s3.bucket,
      Key: key,
      Range: `bytes=${start}-${end}`,
    }),
  );

  if (!result.Body) throw new Error('Empty object body');
  return {
    stream: result.Body as NodeJS.ReadableStream,
    contentType: result.ContentType ?? 'audio/mpeg',
  };
}
