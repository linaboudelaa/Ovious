'use server';

/**
 * @fileOverview Provides health tips for an upcoming calendar event, considering the weather.
 *
 * - getUpcomingEventTips - A function that returns personalized health recommendations for the next event.
 * - UpcomingEventTipsInput - The input type for the getUpcomingEventTips function.
 * - UpcomingEventTipsOutput - The return type for the getUpcomingEventTips function.
 */

import {ai} from '@/ai/genkit';
import { getUpcomingEventTool } from '@/ai/tools/upcoming-event-tool';
import { getWeatherTool } from '@/ai/tools/weather-tool';
import {z} from 'zod';

const UpcomingEventTipsInputSchema = z.object({
  location: z.string().describe("The user's current location (e.g. 'London') for weather lookup."),
});
export type UpcomingEventTipsInput = z.infer<typeof UpcomingEventTipsInputSchema>;

const UpcomingEventTipsOutputSchema = z.object({
    eventTitle: z.string().describe("The title of the event the tips are for. Can also state if no event was found."),
    eventTime: z.string().describe("The time of the event, or a short message if no event is found."),
    tips: z
        .array(z.string())
        .describe('A list of 2-3 tailored health tips. If no event, provide general wellness tips.'),
    hasEvent: z.boolean().describe("Whether an upcoming event was found to determine UI display.")
});
export type UpcomingEventTipsOutput = z.infer<typeof UpcomingEventTipsOutputSchema>;

export async function getUpcomingEventTips(
  input: UpcomingEventTipsInput
): Promise<UpcomingEventTipsOutput> {
  return upcomingEventTipsFlow(input);
}


const prompt = ai.definePrompt({
    name: 'upcomingEventTipsPrompt',
    model: 'googleai/gemini-1.5-flash-latest',
    tools: [getUpcomingEventTool, getWeatherTool],
    input: { schema: UpcomingEventTipsInputSchema },
    output: { schema: UpcomingEventTipsOutputSchema },
    system: `You are a proactive and empathetic health assistant. Your goal is to provide personalized, actionable health and safety tips to help a user prepare for her upcoming event.

1.  First, call the 'getUpcomingEvent' tool to find the user's next event.
2.  If an event is found, call the 'getWeatherForLocation' tool with the user's location to get the current weather.
3.  Analyze the user's upcoming event and the current weather to generate a list of 2-3 concise health and safety tips. Make the advice practical, empathetic, and relevant. For example, if it's a late event, include a safety tip. If it's a physical activity, suggest proper preparation.
4.  If no upcoming event is found, provide 2 general wellness tips for the day and set 'hasEvent' to false. State that no events were found in the title and time fields.
5.  Return the response formatted according to the output schema.`,
});


const upcomingEventTipsFlow = ai.defineFlow(
  {
    name: 'upcomingEventTipsFlow',
    inputSchema: UpcomingEventTipsInputSchema,
    outputSchema: UpcomingEventTipsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI could not generate event tips.');
    }
    return output;
  }
);
