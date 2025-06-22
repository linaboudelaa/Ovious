import { NextResponse } from 'next/server';
import { google } from 'googleapis';

export async function GET() {
    const clientId = process.env.AUTH_GOOGLE_ID;
    const clientSecret = process.env.AUTH_GOOGLE_SECRET;
    const redirectUri = "https://studio--feminahealth-ai.us-central1.hosted.app/api/auth/google/callback";

    if (!clientId || !clientSecret || clientId === 'YOUR_GOOGLE_CLIENT_ID') {
        const errorMessage = "Google authentication is not configured on the server. Please ensure AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET are set with your actual credentials in the .env file.";
        return new Response(JSON.stringify({ error: errorMessage }), {
            status: 500,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    const oauth2Client = new google.auth.OAuth2(
        clientId,
        clientSecret,
        redirectUri
    );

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
