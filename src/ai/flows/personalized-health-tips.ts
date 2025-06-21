// src/ai/flows/personalized-health-tips.ts
'use server';

/**
 * @fileOverview Provides tailored health recommendations based on logged symptoms, calendar events, and weather data.
 *
 * - personalizedHealthTips - A function that returns personalized health recommendations.
 * - PersonalizedHealthTipsInput - The input type for the personalizedHealthTips function.
 * - PersonalizedHealthTipsOutput - The return type for the personalizedHealthTips function.
 */

import {ai} from '@/ai/genkit';
import { getCalendarEventsTool } from '@/ai/tools/calendar-tool';
import { getWeatherTool } from '@/ai/tools/weather-tool';
import {z} from 'zod';

const PersonalizedHealthTipsInputSchema = z.object({
  symptoms: z
    .string()
    .describe('The symptoms logged by the user, comma separated.'),
  location: z.string().describe("The user's current location (city name)."),
});
export type PersonalizedHealthTipsInput = z.infer<
  typeof PersonalizedHealthTipsInputSchema
>;

const PersonalizedHealthTipsOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('A list of tailored health recommendations.'),
});
export type PersonalizedHealthTipsOutput = z.infer<
  typeof PersonalizedHealthTipsOutputSchema
>;

export async function personalizedHealthTips(
  input: PersonalizedHealthTipsInput
): Promise<PersonalizedHealthTipsOutput> {
  return personalizedHealthTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedHealthTipsPrompt',
  model: 'googleai/gemini-1.5-flash-latest',
  tools: [getCalendarEventsTool, getWeatherTool],
  input: {schema: PersonalizedHealthTipsInputSchema},
  output: {schema: PersonalizedHealthTipsOutputSchema},
  prompt: `You are a health and wellness advisor for a health app. Your goal is to provide personalized, actionable health recommendations.

  Analyze the user's logged symptoms. If needed, use the available tools to fetch additional context like the user's calendar events for today (to understand their schedule) and the current weather for their location (to understand their environment).
  
  Synthesize all this information to generate a list of tailored health recommendations. Make the advice practical and empathetic.

  IMPORTANT: Your response must be a valid JSON object that strictly adheres to the output schema. Do not include any introductory text, markdown formatting, or any content outside of the JSON structure.

  Data:
  - Symptoms: {{{symptoms}}}
  - Location for weather lookup: {{{location}}}
  `,
});

const personalizedHealthTipsFlow = ai.defineFlow(
  {
    name: 'personalizedHealthTipsFlow',
    inputSchema: PersonalizedHealthTipsInputSchema,
    outputSchema: PersonalizedHealthTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
