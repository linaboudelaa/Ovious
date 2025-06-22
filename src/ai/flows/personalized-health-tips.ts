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
  userContext: z
    .string()
    .describe("A detailed summary of the user's health profile including conditions, cycle stage, and recent symptom logs."),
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
  input: { schema: z.object({
    userContext: z.string(),
    weather: z.string(),
    calendar: z.string(),
  })},
  output: {schema: PersonalizedHealthTipsOutputSchema},
  prompt: `You are a health and wellness advisor for a women's health app. Your goal is to provide personalized, actionable, and empathetic health recommendations.

  Synthesize the following information to generate a list of 2-4 tailored health recommendations. Be specific and consider all context. If you see a recurring symptom, you can gently point it out and suggest tracking it or consulting a GP.

  - User's Health Profile & Symptoms: {{{userContext}}}
  - Today's schedule: {{{calendar}}}
  - Current weather: {{{weather}}}

  IMPORTANT: Your response must be a valid JSON object that strictly adheres to the output schema. Do not include any introductory text, markdown formatting, or any content outside of the JSON structure.
  `,
});

const personalizedHealthTipsFlow = ai.defineFlow(
  {
    name: 'personalizedHealthTipsFlow',
    inputSchema: PersonalizedHealthTipsInputSchema,
    outputSchema: PersonalizedHealthTipsOutputSchema,
  },
  async ({userContext, location}) => {
    // Manually call tools to gather context
    const weather = await getWeatherTool({ location });
    const calendar = await getCalendarEventsTool({});
    
    // Call the prompt with all context gathered
    const {output} = await prompt({
        userContext,
        weather,
        calendar,
    });
    
    if (!output) {
      console.error('AI failed to generate valid JSON output for personalized health tips.');
      throw new Error("The AI failed to generate a valid response.");
    }

    return output;
  }
);
