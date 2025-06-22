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
  ];
}


/**
 * Fetches calendar events for the current month.
 * @returns A list of the current month's calendar events (mock data).
 */
export async function getThisMonthCalendarEvents(): Promise<CalendarEvent[]> {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();

    // Return a consistent set of mock events for the current month
    return [
        { 
            summary: 'Dentist Appointment', 
            start: new Date(year, month, 5, 14, 0, 0).toISOString(),
            end: new Date(year, month, 5, 15, 0, 0).toISOString()
        },
        { 
            summary: 'Team Offsite', 
            start: new Date(year, month, 15, 9, 0, 0).toISOString(),
            end: new Date(year, month, 15, 17, 0, 0).toISOString() 
        },
        { 
            summary: 'Yoga Class', 
            start: new Date(year, month, 22, 18, 30, 0).toISOString(),
            end: new Date(year, month, 22, 19, 30, 0).toISOString()
        },
        { 
            summary: 'Annual Check-up', 
            start: new Date(year, month, 28, 10, 0, 0).toISOString(),
            end: new Date(year, month, 28, 11, 0, 0).toISOString()
        }
    ].filter(event => new Date(event.start) > today); // Only show future events
}
