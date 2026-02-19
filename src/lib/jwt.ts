import { SignJWT, jwtVerify, type JWTPayload } from 'jose';

interface AdminPayload extends JWTPayload {
  id: number;
  role: 'ADMIN';
}

interface StudentPayload extends JWTPayload {
  id: number;
  role: 'STUDENT';
}

const getSecretKey = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET_KEY is not defined in the environment variables.');
  }
  return new TextEncoder().encode(secret);
};

export async function signAdminToken(payload: AdminPayload): Promise<string> {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1d')
    .sign(getSecretKey());
  return token;
}

export async function signStudentToken(payload: StudentPayload): Promise<string> {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('3d')
    .sign(getSecretKey());
  return token;
}


export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return payload;
  } catch (_e) {
    return null;
  }
}
