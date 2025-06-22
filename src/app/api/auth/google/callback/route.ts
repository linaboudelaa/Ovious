import { NextResponse, type NextRequest } from 'next/server';
import { oauth2Client } from '@/services/google-client';
import { google } from 'googleapis';

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');

    if (!code) {
        return NextResponse.json({ error: 'Authorization code not found.' }, { status: 400 });
    }

    if (!process.env.AUTH_GOOGLE_ID) {
        // Handle case where credentials are not set post-redirect
        const message = "Google authentication is not configured on the server.";
        // Redirect to an error page or the homepage with an error query
        const url = new URL('/', request.url);
        url.searchParams.set('error', message);
        return NextResponse.redirect(url);
    }

    try {
        // In a real production app, you would now exchange the code for tokens.
        // const { tokens } = await oauth2Client.getToken(code);
        // oauth2Client.setCredentials(tokens);

        // Then, you would get the user's profile to identify them.
        // const oauth2 = google.oauth2({ version: 'v2', auth: oauth2Client });
        // const { data: userInfo } = await oauth2.userinfo.get();
        
        // With the user's profile (e.g., userInfo.email), you would:
        // 1. Check if the user exists in your database.
        // 2. If they exist and have completed onboarding, create a session and redirect to '/dashboard'.
        // 3. If they are a new user, create a user record in your database.
        
        // For this demonstration, we will assume every sign-in is a new user
        // and redirect them to the onboarding flow. The onboarding flow itself
        // will handle setting the "logged in" state in localStorage.
        
        const onboardingUrl = new URL('/onboarding', request.url);
        return NextResponse.redirect(onboardingUrl);

    } catch (error) {
        console.error('Error during Google OAuth callback:', error);
        return NextResponse.json({ error: 'Authentication failed.' }, { status: 500 });
    }
}
