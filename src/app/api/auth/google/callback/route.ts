import { getGoogleOAuth2Client } from '@/services/google-client';
import { setSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');
  const errorParam = searchParams.get('error');

  const redirectWithError = (description: string) => {
    const url = new URL('/onboarding', request.nextUrl.origin);
    url.searchParams.set('error', 'auth_failed');
    url.searchParams.set('error_description', description);
    return redirect(url.toString());
  }

  if (errorParam) {
    const errorDescription = searchParams.get('error_description') || `Google authentication failed: ${errorParam}. Please try again.`;
    return redirectWithError(errorDescription);
  }

  if (!code) {
    return redirectWithError('Authorization code not found in Google response.');
  }

  try {
    const oauth2Client = await getGoogleOAuth2Clien();
    const { tokens } = await oauth2Client.getToken(code);
    
    if (!tokens.access_token || !tokens.refresh_token) {
        throw new Error('Failed to retrieve access or refresh token from Google.');
    }

    await setSession({
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
    });

    redirect('/dashboard');

  } catch (error: any) {
    console.error('Failed to exchange authorization code for tokens:', error);
    
    // Pass Google's specific error message directly to the user
    const googleErrorDescription = error?.response?.data?.error_description || error.message || 'An unknown error occurred during token exchange.';

    return redirectWithError(googleErrorDescription);
  }
}
