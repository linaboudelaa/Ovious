import { NextResponse } from 'next/server';
import { oauth2Client } from '@/services/google-client';

export async function GET() {
    if (!oauth2Client) {
        // Handle case where credentials are not set on the server
        const message = "Google authentication is not configured on the server. Please ensure AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET are set as environment variables.";
        return NextResponse.json({ error: message }, { status: 500 });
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
