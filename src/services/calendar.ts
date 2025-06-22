'use server';
/**
 * @fileOverview A service for providing live calendar data from the Google Calendar API.
 */
import { google } from 'googleapis';
import { getOauth2Client } from './google-client';
import { getSession } from '@/lib/session';

export interface CalendarEvent {
  summary: string;
  start: string;
  end: string;
}

/**
 * Fetches calendar events for today from the logged-in user's Google Calendar.
 * @returns A list of today's calendar events.
 */
export async function getTodaysCalendarEvents(): Promise<CalendarEvent[]> {
  const session = await getSession();

  // If there's no session or tokens, the user is not authenticated to make API calls.
  if (!session?.tokens) {
    console.log('No session found, cannot fetch calendar events.');
    // In a real app, you might throw an error, but returning an empty array is safer for the UI.
    return [];
  }

  const oauth2Client = getOauth2Client();
  if (!oauth2Client) {
      console.error('Could not initialize Google client. Check credentials.');
      return [];
  }

  try {
    // Set the credentials on the a new OAuth2 client instance for this request.
    oauth2Client.setCredentials(session.tokens);

    const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

    const res = await calendar.events.list({
      calendarId: 'primary',
      timeMin: startOfDay.toISOString(),
      timeMax: endOfDay.toISOString(),
      maxResults: 10,
      singleEvents: true,
      orderBy: 'startTime',
    });

    const events = res.data.items;
    if (!events || events.length === 0) {
      return [];
    }

    // Format the events to match the expected structure.
    return events.map((event) => ({
      summary: event.summary || 'No Title',
      start: event.start?.dateTime || event.start?.date || '',
      end: event.end?.dateTime || event.end?.date || '',
    }));

  } catch (error) {
    console.error('Error fetching Google Calendar events:', error);
    // If the error is about invalid credentials, it might mean the token expired or was revoked.
    // In a production app, you might trigger a re-authentication flow here.
    // For now, we return an empty array to prevent the app from crashing.
    return [];
  }
}
