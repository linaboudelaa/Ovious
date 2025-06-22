'use server';
/**
 * @fileOverview A service for providing calendar data.
 * In this environment, it returns mock data as live Google Auth is not supported.
 */

export interface CalendarEvent {
  summary: string;
  start: string;
  end: string;
}

/**
 * Fetches calendar events for today.
 * @returns A list of today's calendar events (mock data).
 */
export async function getTodaysCalendarEvents(): Promise<CalendarEvent[]> {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const day = today.getDate();

  // Return a consistent set of mock events for today
  return [
    { 
      summary: 'Project Stand-up', 
      start: new Date(year, month, day, 9, 0, 0).toISOString(),
      end: new Date(year, month, day, 9, 30, 0).toISOString()
    },
    { 
      summary: 'Follow up with Dr. Smith', 
      start: new Date(year, month, day, 11, 0, 0).toISOString(),
      end: new Date(year, month, day, 12, 0, 0).toISOString() 
    },
    { 
      summary: 'Pick up prescription', 
      start: new Date(year, month, day, 17, 0, 0).toISOString(),
      end: new Date(year, month, day, 17, 30, 0).toISOString()
    },
     { 
      summary: 'Yoga Class', 
      start: new Date(year, month, day, 18, 30, 0).toISOString(),
      end: new Date(year, month, day, 19, 30, 0).toISOString()
    }
  ];
}
