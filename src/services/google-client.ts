import { google } from 'googleapis';

// This logic is important for making authentication work both in local development
// and when deployed on Firebase App Hosting. When deployed, App Hosting provides
// the FIREBASE_APP_HOSTING_URL environment variable.
const appBaseUrl = process.env.FIREBASE_APP_HOSTING_URL || 'http://localhost:9002';
const redirectUri = `${appBaseUrl}/api/auth/google/callback`;

// Conditionally create the client to avoid crashing when env vars are missing.
const hasCredentials = process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET;

if (!hasCredentials) {
    console.warn("Google OAuth credentials are not set as environment variables. Google Sign-In will not work.");
}

export const oauth2Client = hasCredentials ? new google.auth.OAuth2(
  process.env.AUTH_GOOGLE_ID,
  process.env.AUTH_GOOGLE_SECRET,
  redirectUri
) : null;
