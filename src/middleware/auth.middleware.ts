// File: src/middleware/auth.ts

import { NextFunction, Request, Response } from 'express';
// Assuming verifyToken is your async function from lib/jwt
import { verifyToken } from '../lib/jwt'; 
// Assuming fail is your custom response formatter from utils
import { fail } from '../utils/response';

// Augment Express Request to include authenticated user info
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        role: 'ADMIN' | 'STUDENT';
      };
    }
  }
}

// This is your expected payload structure
interface JWTPayload {
  id: number;
  role: 'ADMIN' | 'STUDENT';
}

/**
 * Verifies the JWT and validates its payload shape.
 * This is your helper function, which is a great pattern.
 */
async function verifyAndValidate(token: string): Promise<JWTPayload> {
  // 1. Verify the token using your library
  const payload: any = await verifyToken(token);

  // 2. Validate the payload shape
  if (!payload || typeof payload.id !== 'number' || !['ADMIN', 'STUDENT'].includes(payload.role as string)) {
    throw new Error('Invalid token payload');
  }

  return { id: payload.id, role: payload.role as 'ADMIN' | 'STUDENT' };
}

/**
 * This is the auth middleware "factory".
 * It returns a middleware function based on the role you need.
 */
export function auth(requiredRole?: 'ADMIN' | 'STUDENT') {
  // This is the actual Express middleware
  return async (req: Request, res: Response, next: NextFunction) => {
    
    // 1. Get the token from the header
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json(fail('Missing or invalid Authorization header'));
    }

    try {
      // 2. Verify and validate the token
      const token = header.slice(7); // Removes "Bearer "
      const payload = await verifyAndValidate(token);

      // 3. Check role (if required)
      if (requiredRole && payload.role !== requiredRole) {
        // Logged in, but not the right role
        return res.status(403).json(fail('Forbidden: You do not have the required permissions.'));
      }

      // 4. Attach user to request for next handlers
      // This requires the global type declaration (which you did correctly)
      req.user = payload;
      
      // 5. Pass to the next middleware or route handler
      next();

    } catch (error) {
      // Catches errors from verifyAndValidate (e.g., expired, invalid)
      // Log the error for debugging
      console.error('Auth Error:', error); 
      return res.status(401).json(fail('Unauthorized: Invalid token'));
    }
  };
}