import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT ?? '4000', 10),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  apiBasePath: process.env.API_BASE_PATH ?? '/api/v1',
  databaseUrl: process.env.DATABASE_URL ?? '',
  jwtSecret: process.env.JWT_SECRET ?? 'dev-secret-change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  adminEmail: process.env.ADMIN_EMAIL ?? 'admin@mann.app',
  adminPassword: process.env.ADMIN_PASSWORD ?? 'admin123',
  demoPhone: process.env.DEMO_PHONE ?? '9876543210',
  demoOtp: process.env.DEMO_OTP ?? '123456',
  otpExpirySeconds: parseInt(process.env.OTP_EXPIRY_SECONDS ?? '300', 10),
  supportCommissionRate: parseFloat(process.env.SUPPORT_COMMISSION_RATE ?? '0.10'),
  corsOrigin: (process.env.CORS_ORIGIN ?? 'http://localhost:3000').split(','),
  useLocalStorage: process.env.USE_LOCAL_STORAGE === 'true',
  localStoragePath: process.env.LOCAL_STORAGE_PATH ?? './uploads',
  s3: {
    endpoint: process.env.S3_ENDPOINT ?? '',
    accessKey: process.env.S3_ACCESS_KEY ?? '',
    secretKey: process.env.S3_SECRET_KEY ?? '',
    bucket: process.env.S3_BUCKET ?? 'mann-audio',
    region: process.env.S3_REGION ?? 'ap-south-1',
  },
  upload: {
    maxAudioBytes: 50 * 1024 * 1024,
    allowedAudioMimes: [
      'audio/mpeg',
      'audio/mp3',
      'audio/aac',
      'audio/mp4',
      'audio/x-m4a',
    ],
  },
};
