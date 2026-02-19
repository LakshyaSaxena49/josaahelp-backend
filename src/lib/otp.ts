// src/lib/otp.ts
import crypto from 'crypto';

export function generateSecureOtp(length = 6): string {
    const digits = '0123456789';
    const bytes = crypto.randomBytes(length);
    let otp = '';
    for (let i = 0; i < length; i++) otp += digits[bytes[i] % 10];
    return otp;
}
