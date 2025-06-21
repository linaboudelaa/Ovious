'use server';
/**
 * @fileOverview A Genkit tool for fetching the next upcoming Google Calendar event for today.
 */

import { ai } from '@/ai/genkit';
import { getTodaysCalendarEvents } from '@/services/calendar';
import { z } from 'zod';
import { format } from 'date-fns';

function formatEventTime(start: string, end: string): string {
    const startDate = new Date(start);
    const endDate = new Date(end);

    if (start.indexOf('T') === -1) {
        return "All day";
    }

    return `${format(startDate, 'h:mm a')} - ${format(endDate, 'h:mm a')}`;
}


export const getUpcomingEventTool = ai.defineTool(
  {
    name: 'getUpcomingEvent',
    description: "Gets the user's single next upcoming calendar event for today. Use this to provide timely advice for that specific event.",
    inputSchema: z.object({}), // No input needed
    outputSchema: z.object({
        title: z.string().describe("The title of the upcoming event."),
        time: z.string().describe("The formatted time of the event."),
        found: z.boolean().describe("Whether an upcoming event was found.")
    }),
  },
  async () => {
    try {
      const events = await getTodaysCalendarEvents();
      const now = new Date();
      
      const upcomingEvents = events
        .filter(event => new Date(event.start) > now)
        .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());

      if (upcomingEvents.length === 0) {
        return { title: 'No more events scheduled for today.', time: '', found: false };
      }

      const nextEvent = upcomingEvents[0];
      return { 
          title: nextEvent.summary,
          time: formatEventTime(nextEvent.start, nextEvent.end),
          found: true
      };

    } catch (error) {
      console.error('Tool error fetching upcoming event:', error);
      return { title: 'Could not retrieve upcoming calendar event.', time: '', found: false };
    }
  }
);
