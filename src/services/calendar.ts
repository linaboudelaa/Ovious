'use server';
/**
 * @fileOverview A service for providing calendar data.
 * In this environment, it returns mock data as live Google Auth is not supported.
 */

export interface CalendarEvent {
  summary: string;
  start: string;
  end:string;
}

/**
 * Fetches calendar events for today.
 * @returns A list of today's calendar events.
 */
export async function getTodaysCalendarEvents(): Promise<CalendarEvent[]> {
  // In this development environment, live Google Calendar integration is not
  // supported. Returning an empty array to reflect this and avoid confusion
  // with mock data, as requested.
  return [];
}
