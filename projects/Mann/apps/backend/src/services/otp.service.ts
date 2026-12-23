import { config } from '../config';
import { ValidationError } from '../lib/errors';

interface OtpEntry {
  otp: string;
  expiresAt: number;
}

const otpStore = new Map<string, OtpEntry>();

export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) return digits;
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  throw new ValidationError('Invalid phone number. Use 10-digit Indian mobile number.');
}

export function sendOtp(phone: string): { phone: string; expiresInSeconds: number; demoHint?: string } {
  const normalized = normalizePhone(phone);
  const otp =
    normalized === config.demoPhone ? config.demoOtp : generateOtp();

  otpStore.set(normalized, {
    otp,
    expiresAt: Date.now() + config.otpExpirySeconds * 1000,
  });

  // MVP: log OTP in dev (no SMS provider)
  if (config.nodeEnv === 'development') {
    console.log(`[OTP] ${normalized} → ${otp}`);
  }

  const result: { phone: string; expiresInSeconds: number; demoHint?: string } = {
    phone: normalized,
    expiresInSeconds: config.otpExpirySeconds,
  };

  if (normalized === config.demoPhone) {
    result.demoHint = `Demo OTP: ${config.demoOtp}`;
  }

  return result;
}

export function verifyOtp(phone: string, otp: string): boolean {
  const normalized = normalizePhone(phone);

  // Demo credential always works when OTP matches config
  if (normalized === config.demoPhone && otp === config.demoOtp) {
    return true;
  }

  const entry = otpStore.get(normalized);
  if (!entry) return false;
  if (Date.now() > entry.expiresAt) {
    otpStore.delete(normalized);
    return false;
  }
  if (entry.otp !== otp) return false;

  otpStore.delete(normalized);
  return true;
}

function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
