'use server';

/**
 * @fileOverview Provides weather data and an AI-generated insight for a given location.
 *
 * - getWeatherInsights - A function that returns weather data and a health-related insight.
 * - GetWeatherInsightsInput - The input type for the getWeatherInsights function.
 * - GetWeatherInsightsOutput - The return type for the getWeatherInsights function.
 */

import { ai } from '@/ai/genkit';
import { getWeather } from '@/services/weather';
import { z } from 'genkit';

const GetWeatherInsightsInputSchema = z.object({
  lat: z.number().describe("The latitude for the location."),
  lon: z.number().describe("The longitude for the location."),
});
export type GetWeatherInsightsInput = z.infer<typeof GetWeatherInsightsInputSchema>;

const GetWeatherInsightsOutputSchema = z.object({
    location: z.string().describe('The name of the location for the weather data.'),
    temperature: z.number().describe('The current temperature in Celsius.'),
    description: z.string().describe('A brief description of the weather (e.g., "clear sky").'),
    humidity: z.number().describe('The current humidity percentage.'),
    insight: z.string().describe('A short, health-related insight based on the weather.'),
    error: z.string().optional().describe('An error message if the lookup failed.')
});
export type GetWeatherInsightsOutput = z.infer<typeof GetWeatherInsightsOutputSchema>;

export async function getWeatherInsights(
  input: GetWeatherInsightsInput
): Promise<GetWeatherInsightsOutput> {
  return getWeatherInsightsFlow(input);
}

const prompt = ai.definePrompt({
    name: 'weatherInsightPrompt',
    model: 'googleai/gemini-1.5-flash-latest',
    input: { schema: z.object({ weatherJson: z.string() }) },
    output: { schema: z.object({ insight: z.string().describe('A short, health-related insight based on the weather for a health app.') }) },
    prompt: `Based on the following weather data (JSON), provide a single, short, practical, and empathetic health-related insight for a user of a health app. For example, if it's hot and sunny, suggest hydration and sunscreen. If it's cold and rainy, suggest indoor exercises or a warm bath.

Weather Data:
{{{weatherJson}}}
`,
});


const getWeatherInsightsFlow = ai.defineFlow(
  {
    name: 'getWeatherInsightsFlow',
    inputSchema: GetWeatherInsightsInputSchema,
    outputSchema: GetWeatherInsightsOutputSchema,
  },
  async ({ lat, lon }) => {
    try {
        const weatherData = await getWeather({ lat, lon });

        if ('error' in weatherData) {
            return { location: 'Unknown', temperature: 0, description: '', humidity: 0, insight: '', error: weatherData.error };
        }

        const { output } = await prompt({ weatherJson: JSON.stringify(weatherData) });
        
        if (!output) {
            throw new Error('AI could not generate an insight.');
        }

        return {
            location: weatherData.name,
            temperature: weatherData.main.temp,
            description: weatherData.weather[0].description,
            humidity: weatherData.main.humidity,
            insight: output.insight,
        };

    } catch (e) {
        console.error(`Error in getWeatherInsightsFlow: ${e}`);
        const errorMessage = (e as Error).message;
        // Check for API key error specifically
        if (errorMessage.includes('API key')) {
            return { location: 'Unknown', temperature: 0, description: '', humidity: 0, insight: '', error: 'OpenWeatherMap API key is not configured.' };
        }
        return { location: 'Unknown', temperature: 0, description: '', humidity: 0, insight: '', error: `Could not retrieve weather for your location.` };
    }
  }
);
