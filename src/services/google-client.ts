'use server';
/**
 * @fileOverview Manages Google OAuth2 client creation and user authentication.
 */

import { google } from 'googleapis';
import { getSession } from '@/lib/session';

/**
 * Creates a new Google OAuth2 client with the application's credentials.
 * This client is used to initiate the OAuth flow and exchange tokens.
 * @returns A configured OAuth2Client instance.
 */
export async function getGoogleOAuth2Client() {
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = process.env;

  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
    throw new Error("Google API credentials (client ID and secret) are not set in environment variables.");
  }

  const redirectUri = process.env.NODE_ENV === 'production'
    ? 'https://your-production-url/api/auth/google/callback' // IMPORTANT: Update with your production URL
    : 'http://localhost:9002/api/auth/google/callback';

  return new google.auth.OAuth2(
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    redirectUri
  );
}

/**
 * Retrieves the authenticated client for the current user from their session.
 * This client is pre-loaded with the user's access/refresh tokens.
 * @returns An authenticated OAuth2Client instance or null if the user is not authenticated.
 */
export async function getUserAuthenticatedClient() {
  const session = await getSession();
  if (!session?.accessToken) {
    return null;
  }

  const oauth2Client = await getGoogleOAuth2Client();
  oauth2Client.setCredentials({
    access_token: session.accessToken,
    refresh_token: session.refreshToken,
  });

  return oauth2Client;
}
