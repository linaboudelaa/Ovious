import { NextResponse } from 'next/server';
import { oauth2Client } from '@/services/google-client';

export async function GET() {
    if (!process.env.AUTH_GOOGLE_ID || !process.env.AUTH_GOOGLE_SECRET) {
        // Handle case where credentials are not set on the server
        const message = "Google authentication is not configured. Please set AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET in your .env file.";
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
