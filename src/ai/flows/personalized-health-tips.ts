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
import {z} from 'genkit';

const PersonalizedHealthTipsInputSchema = z.object({
  symptoms: z
    .string()
    .describe('The symptoms logged by the user, comma separated.'),
  calendarEvents: z
    .string()
    .describe('The user calendar events, comma separated.'),
  weatherData: z.string().describe('The current weather data.'),
});
export type PersonalizedHealthTipsInput = z.infer<
  typeof PersonalizedHealthTipsInputSchema
>;

const PersonalizedHealthTipsOutputSchema = z.object({
  recommendation: z.string().describe('The tailored health recommendation.'),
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
  input: {schema: PersonalizedHealthTipsInputSchema},
  output: {schema: PersonalizedHealthTipsOutputSchema},
  prompt: `You are a health and wellness advisor providing personalized health recommendations to users based on their logged symptoms, calendar events, and weather data.

  Symptoms: {{{symptoms}}}
  Calendar Events: {{{calendarEvents}}}
  Weather Data: {{{weatherData}}}

  Based on this information, provide a tailored health recommendation to the user.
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
