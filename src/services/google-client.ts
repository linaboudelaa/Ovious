'use server';

import { google } from 'googleapis';

let oAuth2Client: any;

function getAuthenticatedClient() {
  if (oAuth2Client) {
    return oAuth2Client;
  }

  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN } = process.env;

  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_REFRESH_TOKEN) {
    console.warn("Google API credentials are not set in the environment variables. Calendar integration will not work.");
    return null;
  }

  oAuth2Client = new google.auth.OAuth2(
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET
  );

  oAuth2Client.setCredentials({
    refresh_token: GOOGLE_REFRESH_TOKEN,
  });

  return oAuth2Client;
}

export { getAuthenticatedClient };
