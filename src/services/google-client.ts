import { google } from 'googleapis';

/**
 * Creates and configures a new Google OAuth2 client on-demand.
 * This approach is more robust for serverless environments where environment
 * variables might be injected late in the startup process.
 * @returns A configured google.auth.OAuth2 instance or null if credentials are not set.
 */
export function getOauth2Client() {
    // Read credentials directly from process.env, which is the correct way for the App Router.
    const clientId = process.env.AUTH_GOOGLE_ID;
    const clientSecret = process.env.AUTH_GOOGLE_SECRET;
    
    // Use the correct public application URL for the redirect URI.
    const redirectUri = "https://studio--feminahealth-ai.us-central1.hosted.app/api/auth/google/callback";

    if (!clientId || !clientSecret) {
        console.warn("Google OAuth credentials (AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET) are not set in the environment. Google Sign-In will not work.");
        return null;
    }

    return new google.auth.OAuth2(
        clientId,
        clientSecret,
        redirectUri
    );
}
