'use server';
/**
 * @fileOverview A service for interacting with the Google Calendar API.
 */

import { google } from 'googleapis';
import { getAuthenticatedClient } from './google-client';

export interface CalendarEvent {
  summary: string;
  start: string;
  end: string;
}

/**
 * Fetches calendar events for today.
 * @returns A list of today's calendar events.
 */
export async function getTodaysCalendarEvents(): Promise<CalendarEvent[]> {
  const auth = getAuthenticatedClient();
  if (!auth) {
    // Return an empty array or throw an error if credentials are not configured
    // For the UI, returning an empty array with a console warning is graceful.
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
    // Return empty array to prevent UI crash
    return [];
  }
}
