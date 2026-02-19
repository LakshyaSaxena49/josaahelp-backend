// src/lib/utils.ts
import { z } from 'zod';
import crypto from 'crypto';

export const strongPasswordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters long')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

export function generateOtp(length = 4): string {
  let otp = '';
  for (let i = 0; i < length; i++) otp += Math.floor(Math.random() * 10);
  return otp;
}

// cryptographically secure version (preferred)
export function generateSecureOtp(length = 6): string {
  const bytes = crypto.randomBytes(length);
  const digits = '0123456789';
  let otp = '';
  for (let i = 0; i < length; i++) otp += digits[bytes[i] % 10];
  return otp;
}
