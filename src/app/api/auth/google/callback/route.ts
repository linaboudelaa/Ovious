import { getGoogleOAuth2Client } from '@/services/google-client';
import { setSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');

  if (!code) {
    // Redirect to a specific error page or home with an error message
    return new Response('Authorization code not found.', { status: 400 });
  }

  const oauth2Client = await getGoogleOAuth2Client();

  try {
    const { tokens } = await oauth2Client.getToken(code);
    
    if (!tokens.access_token || !tokens.refresh_token) {
        throw new Error('Failed to retrieve access or refresh token.');
    }

    await setSession({
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
    });

    // Redirect user to the dashboard after successful authentication
    redirect('/dashboard');

  } catch (error) {
    console.error('Failed to exchange authorization code for tokens:', error);
    // Handle error appropriately
    return new Response('Authentication failed.', { status: 500 });
  }
}
