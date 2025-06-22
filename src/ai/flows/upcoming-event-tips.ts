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
import { getWeather } from '@/services/weather';
import {z} from 'zod';

const UpcomingEventTipsInputSchema = z.object({
  lat: z.number().describe("The user's current latitude for weather lookup."),
  lon: z.number().describe("The user's current longitude for weather lookup."),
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

const upcomingEventTipsFlow = ai.defineFlow(
  {
    name: 'upcomingEventTipsFlow',
    inputSchema: UpcomingEventTipsInputSchema,
    outputSchema: UpcomingEventTipsOutputSchema,
  },
  async ({ lat, lon }) => {
    
    // 1. Get event
    const eventResult = await getUpcomingEventTool({});
    if (!eventResult.found) {
        return {
            eventTitle: "No upcoming events",
            eventTime: "Enjoy your free time!",
            tips: ["This is a great time to relax or do some light exercise.", "Consider planning your meals for the week ahead."],
            hasEvent: false,
        }
    }

    // 2. Get weather
    const weatherResult = await getWeather({ lat, lon });
    let weatherSummary = "Weather data not available.";
    if (!('error' in weatherResult)) {
        weatherSummary = `Current weather in ${weatherResult.name}: ${weatherResult.main.temp}°C, ${weatherResult.weather[0].description}.`;
    } else if (weatherResult.error.includes('API key')) {
        // Let the LLM know the key is missing so it can provide a graceful tip.
        weatherSummary = "Weather data is unavailable due to a configuration issue.";
    }

    // 3. Generate tips
    const { output } = await ai.generate({
        model: 'googleai/gemini-1.5-flash-latest',
        prompt: `You are a proactive and empathetic health assistant for women. Your goal is to provide personalized, actionable health and safety tips to help a user prepare for her upcoming event.

Analyze the user's upcoming event and the current weather to generate a list of 2-3 concise health and safety tips. Make the advice practical, empathetic, and relevant to a woman's perspective. For example, if it's a late event, include a safety tip. If it's a physical activity, suggest proper preparation.

Upcoming Event: "${eventResult.title}"
Weather: ${weatherSummary}
`,
        output: {
            schema: z.object({
                tips: z.array(z.string()).describe('A list of 2-3 tailored health and safety tips for a woman.')
            })
        }
    });

    if (!output) {
        throw new Error("Could not generate tips.");
    }

    return {
        eventTitle: eventResult.title,
        eventTime: eventResult.time,
        tips: output.tips,
        hasEvent: true,
    };
  }
);
