'use server';

import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';

const secretKey = process.env.SESSION_SECRET;

interface SessionPayload {
  accessToken: string;
  refreshToken: string;
  expires?: Date;
}

function getKey(): Uint8Array {
    if (!secretKey) {
      throw new Error('SESSION_SECRET environment variable is not set. Please add it to your .env file.');
    }
    return new TextEncoder().encode(secretKey);
}


export async function encrypt(payload: any) {
  const key = getKey();
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1w') // Session expires in one week
    .sign(key);
}

export async function decrypt(input: string): Promise<any> {
  const key = getKey();
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ['HS256'],
    });
    return payload;
  } catch (error) {
    console.error('Failed to verify session:', error);
    return null;
  }
}

export async function setSession(payload: SessionPayload) {
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  const session = await encrypt({ ...payload, expires });

  cookies().set('session', session, {
    expires,
    httpOnly: true,
    path: '/',
  });
}

export async function getSession() {
  const sessionCookie = cookies().get('session')?.value;
  if (!sessionCookie) return null;
  return await decrypt(sessionCookie);
}

export async function deleteSession() {
  cookies().delete('session');
}
