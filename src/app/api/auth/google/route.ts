import { NextResponse } from 'next/server';
import { oauth2Client } from '@/services/google-client';

export async function GET() {
    if (!process.env.AUTH_GOOGLE_ID) {
        // Handle case where credentials are not set on the server
        const message = "Google authentication is not configured. Please set AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET, and AUTH_REDIRECT_URI in your .env file.";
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
