import { NextResponse, type NextRequest } from 'next/server';
import { oauth2Client } from '@/services/google-client';

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');

    if (!code) {
        const url = new URL('/', request.url);
        url.searchParams.set('error', 'Authorization code not found.');
        return NextResponse.redirect(url);
    }

    if (!process.env.AUTH_GOOGLE_ID) {
        const message = "Google authentication is not configured on the server.";
        const url = new URL('/', request.url);
        url.searchParams.set('error', message);
        return NextResponse.redirect(url);
    }

    try {
        // Exchange the authorization code for access tokens.
        // This step confirms the user has successfully authenticated with Google.
        const { tokens } = await oauth2Client.getToken(code);
        // In a real app, you would now securely store these tokens (e.g., in an encrypted cookie)
        // and create a user session. For this app, we're just confirming auth.
        oauth2Client.setCredentials(tokens);
        
        // Now that authentication is confirmed, redirect to a client-side
        // page that can check localStorage and route accordingly.
        const authCompleteUrl = new URL('/auth/complete', request.url);
        return NextResponse.redirect(authCompleteUrl);

    } catch (error) {
        console.error('Error during Google OAuth callback:', error);
        const url = new URL('/', request.url);
        url.searchParams.set('error', 'Authentication failed.');
        return NextResponse.redirect(url);
    }
}
