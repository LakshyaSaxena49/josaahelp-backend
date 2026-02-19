// lib/auth.ts (Express-friendly)
import type { Request } from 'express';
import { jwtVerify } from 'jose';

const getSecretKey = () => {
  const secret = process.env.JWT_SECRET_KEY;
  if (!secret) {
    throw new Error('JWT_SECRET_KEY is not defined in the environment variables.');
  }
  return new TextEncoder().encode(secret);
};

export async function verifyAuth(token: string) {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return payload;
  } catch (_e) {
    return null;
  }
}

export function getTokenFromRequest(req: Request) {
  const authHeader = req.headers['authorization'] || req.headers['Authorization' as any];
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  return null;
}


