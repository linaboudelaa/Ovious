import { NextResponse } from 'next/server';
import { oauth2Client } from '@/services/google-client';

export async function GET() {
    const appBaseUrl = process.env.APP_BASE_URL || 'http://localhost:9002';

    if (!oauth2Client) {
        // This is a server-side issue. It's better to return a server error
        // or a generic error message than to redirect with a complex query param.
        return new Response(JSON.stringify({ error: "Google authentication is not configured on the server. Please ensure AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET are set as environment variables." }), {
            status: 500,
            headers: {
                'Content-Type': 'application/json',
            },
        });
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
