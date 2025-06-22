import { NextResponse } from 'next/server';
import { getOauth2Client } from '@/services/google-client';

export async function GET() {
    const oauth2Client = getOauth2Client();

    if (!oauth2Client) {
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
