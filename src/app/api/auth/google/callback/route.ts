import { getGoogleOAuth2Client } from '@/services/google-client';
import { setSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');
  const errorParam = searchParams.get('error');

  if (errorParam) {
    const url = new URL('/onboarding', request.nextUrl.origin);
    url.searchParams.set('error', 'auth_failed');
    url.searchParams.set('error_description', `Google authentication failed: ${errorParam}. Please try again.`);
    return redirect(url.toString());
  }

  if (!code) {
    const url = new URL('/onboarding', request.nextUrl.origin);
    url.searchParams.set('error', 'auth_failed');
    url.search_params.set('error_description', 'Authorization code not found in Google response.');
    return redirect(url.toString());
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

  } catch (error: any) {
    console.error('Failed to exchange authorization code for tokens:', error);
    const errorDescription = error?.response?.data?.error_description || 'An unknown error occurred. Please check your Google API configuration and try again.';
    const url = new URL('/onboarding', request.nextUrl.origin);
    url.searchParams.set('error', 'auth_failed');
    url.searchParams.set('error_description', errorDescription);
    return redirect(url.toString());
  }
}
