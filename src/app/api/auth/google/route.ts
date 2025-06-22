import { NextResponse } from 'next/server';
import { oauth2Client } from '@/services/google-client';

export async function GET() {
    const appBaseUrl = process.env.APP_BASE_URL || 'http://localhost:9002';

    if (!oauth2Client) {
        // Handle case where credentials are not set on the server by redirecting
        // back to the homepage with a clear error message.
        const message = "Google authentication is not configured on the server. Please ensure AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET are set as environment variables in the .env file.";
        const url = new URL('/', appBaseUrl);
        url.searchParams.set('error', message);
        return NextResponse.redirect(url);
    }

    const scopes = [
        'https://www.googleapis.com/auth/userinfo.profile',
        'https://www.googleapis.com/auth/userinfo.email',
        'https://www.googleapis.com/auth/calendar.readonly'
    ];

    const url = oauth2Client.generateAuthUrl({
        access_type: 'offline',
        scope: scopes,
    });

    return NextResponse.redirect(url);
}
