import { NextResponse, type NextRequest } from 'next/server';
import { google } from 'googleapis';
import { createSession } from '@/lib/session';

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');
    
    const appBaseUrl = "https://studio--feminahealth-ai.us-central1.hosted.app";
    const redirectUri = "https://studio--feminahealth-ai.us-central1.hosted.app/api/auth/google/callback";

    const clientId = process.env.AUTH_GOOGLE_ID;
    const clientSecret = process.env.AUTH_GOOGLE_SECRET;

    if (!clientId || !clientSecret || clientId === 'YOUR_GOOGLE_CLIENT_ID') {
        const message = "Google authentication is not configured on the server. Please add your credentials to the .env file.";
        const url = new URL('/', appBaseUrl);
        url.searchParams.set('error', message);
        return NextResponse.redirect(url);
    }
    
    const oauth2Client = new google.auth.OAuth2(
        clientId,
        clientSecret,
        redirectUri
    );

    if (!code) {
        const url = new URL('/', appBaseUrl);
        url.searchParams.set('error', 'Authorization code not found.');
        return NextResponse.redirect(url);
    }

    try {
        // Exchange the authorization code for access tokens.
        const { tokens } = await oauth2Client.getToken(code);
        oauth2Client.setCredentials(tokens);

        // Create a secure, server-side session cookie with the tokens.
        await createSession(tokens);

        // Fetch user's profile information
        const oauth2 = google.oauth2({
            auth: oauth2Client,
            version: 'v2'
        });
        const { data: userInfo } = await oauth2.userinfo.get();
        
        // Now that authentication is confirmed, redirect to a client-side
        // page that can check localStorage and route accordingly.
        const authCompleteUrl = new URL('/auth/complete', appBaseUrl);

        // Pass user info to the client-side page via query parameters
        if (userInfo) {
            authCompleteUrl.searchParams.set('name', userInfo.name || '');
            authCompleteUrl.searchParams.set('email', userInfo.email || '');
            authCompleteUrl.searchParams.set('picture', userInfo.picture || '');
        }

        return NextResponse.redirect(authCompleteUrl);

    } catch (error) {
        console.error('Error during Google OAuth callback:', error);
        const url = new URL('/', appBaseUrl);
        // Check if the error is an invalid_client error, which indicates bad credentials.
        if (error instanceof Error && error.message.includes('invalid_client')) {
             url.searchParams.set('error', 'Authentication failed: The provided Google credentials are invalid.');
        } else {
             url.searchParams.set('error', 'Authentication failed during callback.');
        }
        return NextResponse.redirect(url);
    }
}
