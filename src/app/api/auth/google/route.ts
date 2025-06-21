import { getGoogleOAuth2Client } from '@/services/google-client';
import { redirect } from 'next/navigation';

export async function GET() {
  const oauth2Client = await getGoogleOAuth2Client();

  // Define the scopes required for accessing the calendar
  const scopes = ['https://www.googleapis.com/auth/calendar.readonly'];

  // Generate the URL for the consent screen
  const authorizationUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline', // 'offline' gets a refresh token
    scope: scopes,
    prompt: 'consent', // Force consent screen to get a refresh token every time
  });

  // Redirect the user to the authorization URL
  redirect(authorizationUrl);
}
