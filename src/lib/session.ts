import 'server-only';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import type { Credentials } from 'google-auth-library';

// Ensure the session secret is set in the environment variables.
const secretKey = process.env.SESSION_SECRET;
if (!secretKey) {
    throw new Error('SESSION_SECRET is not set in the environment variables.');
}
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: { tokens: Credentials; expires: Date }) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('30d') // The JWT itself will be valid for 30 days.
    .sign(key);
}

export async function decrypt(input: string): Promise<{ tokens: Credentials; expires: Date } | null> {
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ['HS256'],
    });
    return payload as { tokens: Credentials; expires: Date };
  } catch (e) {
    // It's normal for a cookie to be invalid or expired.
    console.log('Session decryption failed. It may be expired or invalid.');
    return null;
  }
}

/**
 * Gets the current session from the cookie.
 */
export async function getSession() {
    const cookie = cookies().get('session')?.value;
    if (!cookie) return null;
    return decrypt(cookie);
}

/**
 * Creates a new session, encrypting the tokens and setting them in an httpOnly cookie.
 */
export async function createSession(tokens: Credentials) {
    // The cookie will expire in 30 days.
    const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    const session = await encrypt({ tokens, expires });

    // Save the session in a secure, httpOnly cookie.
    cookies().set('session', session, { expires, httpOnly: true, secure: process.env.NODE_ENV === 'production', path: '/' });
}

/**
 * Deletes the session cookie.
 */
export async function deleteSession() {
    cookies().set('session', '', { expires: new Date(0), path: '/' });
}
