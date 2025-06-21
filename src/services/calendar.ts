'use server';
/**
 * @fileOverview A service for interacting with the Google Calendar API for a logged-in user.
 */

import { google } from 'googleapis';
import { getUserAuthenticatedClient } from './google-client';

export interface CalendarEvent {
  summary: string;
  start: string;
  end: string;
}

/**
 * Fetches calendar events for today for the authenticated user.
 * @returns A list of today's calendar events.
 */
export async function getTodaysCalendarEvents(): Promise<CalendarEvent[]> {
  const auth = await getUserAuthenticatedClient();
  if (!auth) {
    // This can happen if the user is not logged in or their session is invalid.
    // The UI should handle this state gracefully.
    return [];
  }

  const calendar = google.calendar({ version: 'v3', auth });

  const today = new Date();
  const startOfDay = new Date(today.setHours(0, 0, 0, 0)).toISOString();
  const endOfDay = new Date(today.setHours(23, 59, 59, 999)).toISOString();

  try {
    const res = await calendar.events.list({
      calendarId: 'primary',
      timeMin: startOfDay,
      timeMax: endOfDay,
      maxResults: 10,
      singleEvents: true,
      orderBy: 'startTime',
    });

    const events = res.data.items;
    if (!events || events.length === 0) {
      return [];
    }

    return events.map((event: any) => ({
      summary: event.summary || 'No Title',
      start: event.start.dateTime || event.start.date,
      end: event.end.dateTime || event.end.date,
    }));
  } catch (error) {
    console.error('Error fetching calendar events:', error);
    // You might want to handle different kinds of errors differently
    // e.g., token expiry errors could trigger a re-authentication flow.
    throw new Error('Could not fetch calendar events.');
  }
}
