import { google } from 'googleapis';
import getConfig from 'next/config';

const { serverRuntimeConfig } = getConfig() || {};

/**
 * Creates and configures a new Google OAuth2 client on-demand.
 * This approach is more robust for serverless environments where environment
 * variables might be injected late in the startup process.
 * @returns A configured google.auth.OAuth2 instance or null if credentials are not set.
 */
export function getOauth2Client() {
    // Use serverRuntimeConfig to access environment variables.
    // This is a more robust way to access secrets in some production environments.
    const clientId = serverRuntimeConfig?.AUTH_GOOGLE_ID;
    const clientSecret = serverRuntimeConfig?.AUTH_GOOGLE_SECRET;
    
    // This logic is important for making authentication work both in local development
    // and when deployed on Firebase. The APP_BASE_URL should be set in your
    // environment variables to your public-facing app URL.
    const appBaseUrl = process.env.APP_BASE_URL || 'http://localhost:9002';
    const redirectUri = `${appBaseUrl}/api/auth/google/callback`;

    if (!clientId || !clientSecret) {
        console.warn("Google OAuth credentials are not set in the server runtime config. Google Sign-In will not work.");
        return null;
    }

    return new google.auth.OAuth2(
        clientId,
        clientSecret,
        redirectUri
    );
}
