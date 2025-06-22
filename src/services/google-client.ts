import { google } from 'googleapis';

// This logic is important for making authentication work both in local development
// and when deployed on Firebase App Hosting. When deployed, App Hosting provides
// the FIREBASE_APP_HOSTING_URL environment variable.
const appBaseUrl = process.env.FIREBASE_APP_HOSTING_URL || 'http://localhost:9002';
const redirectUri = `${appBaseUrl}/api/auth/google/callback`;

if (!process.env.AUTH_GOOGLE_ID || !process.env.AUTH_GOOGLE_SECRET) {
    // In a real app, you'd throw an error. For this environment, we'll log a warning
    // and the auth routes will handle this gracefully.
    console.warn("Google OAuth credentials are not set in .env. Google Sign-In will not work until they are provided.");
}

export const oauth2Client = new google.auth.OAuth2(
  process.env.AUTH_GOOGLE_ID,
  process.env.AUTH_GOOGLE_SECRET,
  redirectUri
);
