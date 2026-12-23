import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma';
import { config } from '../config';
import { AppError, NotFoundError, ValidationError } from '../lib/errors';
import { UserRole } from '../lib/constants';
import { normalizePhone, verifyOtp } from './otp.service';

function signToken(user: { id: string; email: string | null; phone: string | null; role: string }) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email ?? undefined,
      phone: user.phone ?? undefined,
      role: user.role,
    },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn as jwt.SignOptions['expiresIn'] },
  );
}

function toAuthUser(user: { id: string; email: string | null; phone: string | null; name: string; role: string }) {
  return {
    id: user.id,
    email: user.email,
    phone: user.phone,
    name: user.name,
    role: user.role,
  };
}

export async function login(email: string, password: string) {
  if (!email || !password) {
    throw new ValidationError('Email and password are required');
  }

  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!user || !user.isActive) {
    throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
  }

  return {
    token: signToken(user),
    user: toAuthUser(user),
  };
}

export async function loginWithOtp(phone: string, otp: string) {
  const normalized = normalizePhone(phone);

  if (!verifyOtp(normalized, otp)) {
    throw new AppError(401, 'INVALID_OTP', 'Invalid or expired OTP');
  }

  let user = await prisma.user.findUnique({ where: { phone: normalized } });

  if (!user) {
    user = await prisma.user.create({
      data: {
        phone: normalized,
        name: `User ${normalized.slice(-4)}`,
        passwordHash: await hashPassword(crypto.randomUUID()),
        role: UserRole.LISTENER,
        preferredLanguages: '[]',
        preferredGenres: '[]',
      },
    });
  }

  if (!user.isActive) {
    throw new AppError(403, 'ACCOUNT_SUSPENDED', 'Account is suspended');
  }

  return {
    token: signToken(user),
    user: toAuthUser(user),
  };
}

export async function getMe(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { artist: true },
  });
  if (!user) throw new NotFoundError('User not found');

  return {
    id: user.id,
    email: user.email,
    phone: user.phone,
    name: user.name,
    role: user.role,
    isActive: user.isActive,
    artist: user.artist
      ? { id: user.artist.id, artistName: user.artist.artistName }
      : null,
  };
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function ensureDemoListener() {
  const phone = config.demoPhone;
  const existing = await prisma.user.findUnique({ where: { phone } });
  if (existing) return existing;

  return prisma.user.create({
    data: {
      phone,
      name: 'Demo Listener',
      passwordHash: await hashPassword('demo-not-used'),
      role: UserRole.LISTENER,
      preferredLanguages: JSON.stringify(['Hindi', 'English']),
      preferredGenres: JSON.stringify(['Indie Pop']),
    },
  });
}

export async function ensureAdminUser() {
  const email = config.adminEmail.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return existing;

  return prisma.user.create({
    data: {
      email,
      phone: '9000000001',
      name: 'Admin',
      passwordHash: await hashPassword(config.adminPassword),
      role: UserRole.ADMIN,
      preferredLanguages: '[]',
      preferredGenres: '[]',
    },
  });
}
