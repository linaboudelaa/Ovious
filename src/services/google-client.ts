import { google } from 'googleapis';

if (!process.env.AUTH_GOOGLE_ID || !process.env.AUTH_GOOGLE_SECRET || !process.env.AUTH_REDIRECT_URI) {
    // In a real app, you'd throw an error. For this environment, we'll log a warning
    // and the auth routes will handle this gracefully.
    console.warn("Google OAuth credentials are not set in .env. Google Sign-In will not work until they are provided.");
}

export const oauth2Client = new google.auth.OAuth2(
  process.env.AUTH_GOOGLE_ID,
  process.env.AUTH_GOOGLE_SECRET,
  process.env.AUTH_REDIRECT_URI
);
