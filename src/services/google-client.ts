'use server';
/**
 * @fileOverview Manages Google OAuth2 client creation and user authentication.
 */

import { google } from 'googleapis';
import { getSession } from '@/lib/session';

/**
 * Returns the status of Google API configuration from environment variables.
 * @returns An object with the configuration status and the credentials.
 */
export async function getGoogleAuthConfig() {
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI } = process.env;

  const isConfigured = !!(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET && GOOGLE_REDIRECT_URI);

  return {
    isConfigured,
    clientId: GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
    redirectUri: GOOGLE_REDIRECT_URI,
  };
}


/**
 * Creates a new Google OAuth2 client with the application's credentials.
 * This client is used to initiate the OAuth flow and exchange tokens.
 * @returns A configured OAuth2Client instance.
 */
export async function getGoogleOAuth2Client() {
  const config = await getGoogleAuthConfig();

  if (!config.isConfigured) {
    throw new Error("Google API credentials (client ID, secret, and redirect URI) are not fully set in environment variables.");
  }

  return new google.auth.OAuth2(
    config.clientId,
    config.clientSecret,
    config.redirectUri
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

  try {
    const oauth2Client = await getGoogleOAuth2Client();
    oauth2Client.setCredentials({
      access_token: session.accessToken,
      refresh_token: session.refreshToken,
    });
    return oauth2Client;
  } catch (error) {
    // This will catch the error from getGoogleOAuth2Client if not configured
    console.error("Could not get user authenticated client:", error);
    return null;
  }
}
