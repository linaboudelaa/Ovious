import { getGoogleOAuth2Client } from '@/services/google-client';
import { setSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');
  const errorParam = searchParams.get('error');

  if (errorParam) {
    const errorDescription = searchParams.get('error_description') || `Google authentication failed: ${errorParam}. Please try again.`;
    const url = new URL('/onboarding', request.nextUrl.origin);
    url.searchParams.set('error', 'auth_failed');
    url.searchParams.set('error_description', errorDescription);
    return redirect(url.toString());
  }

  if (!code) {
    const url = new URL('/onboarding', request.nextUrl.origin);
    url.searchParams.set('error', 'auth_failed');
    url.searchParams.set('error_description', 'Authorization code not found in Google response.');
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
    
    const googleError = error?.response?.data;

    // Combine error type and description for better client-side matching.
    const errorKey = googleError?.error || 'auth_failed'; // e.g., 'access_denied'
    const errorDescription = googleError?.error_description || 'An unknown error occurred.';
    const combinedError = `${errorKey}: ${errorDescription}`;

    const url = new URL('/onboarding', request.nextUrl.origin);
    url.searchParams.set('error', 'auth_failed'); // Keep this generic for step logic
    url.searchParams.set('error_description', combinedError); // Send the detailed, combined error string
    return redirect(url.toString());
  }
}
