'use server';
/**
 * @fileOverview A Genkit tool for fetching today's Google Calendar events.
 */

import { ai } from '@/ai/genkit';
import { getTodaysCalendarEvents } from '@/services/calendar';
import { z } from 'zod';

export const getCalendarEventsTool = ai.defineTool(
  {
    name: 'getTodaysCalendarEvents',
    description: "Gets the user's calendar events for today to understand their schedule and commitments.",
    inputSchema: z.object({}), // No input needed
    outputSchema: z.string().describe("A summary of today's calendar events."),
  },
  async () => {
    try {
      const events = await getTodaysCalendarEvents();
      if (events.length === 0) {
        return 'No events scheduled for today.';
      }
      const eventSummaries = events.map(
        (event) => `${event.summary} (from ${new Date(event.start).toLocaleTimeString()} to ${new Date(event.end).toLocaleTimeString()})`
      );
      return `Today's events are: ${eventSummaries.join(', ')}.`;
    } catch (error) {
      console.error('Tool error fetching calendar events:', error);
      return 'Could not retrieve calendar events.';
    }
  }
);
