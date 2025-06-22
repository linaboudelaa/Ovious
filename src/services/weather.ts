'use server';
/**
 * @fileOverview A service for fetching weather data using Google's AI.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export interface WeatherData {
    name: string; // The name of the city
    weather: {
        description: string;
    }[];
    main: {
        temp: number;
        humidity: number;
    };
}

const WeatherDataSchema = z.object({
    name: z.string().describe("The name of the city for the weather data."),
    weather: z.array(z.object({
        description: z.string().describe('A brief description of the weather (e.g., "clear sky", "light rain").')
    })).nonempty().describe("An array containing a single weather object with a description."),
    main: z.object({
        temp: z.number().describe("The current temperature in Celsius."),
        humidity: z.number().describe("The current humidity percentage (0-100).")
    })
});

interface WeatherError {
    error: string;
}

type WeatherInput = { location: string } | { lat: number; lon: number };

/**
 * Fetches current weather for a given location using Google's AI.
 * @param input An object containing either a `location` string or `lat` and `lon` numbers.
 * @returns A promise that resolves to the weather data or an error object.
 */
export async function getWeather(input: WeatherInput): Promise<WeatherData | WeatherError> {
    const locationQuery = 'location' in input 
        ? `the city: ${input.location}` 
        : `the latitude ${input.lat} and longitude ${input.lon}`;

    try {
        const { output } = await ai.generate({
            model: 'googleai/gemini-1.5-flash-latest',
            prompt: `Get the current weather for ${locationQuery}. Provide the temperature in Celsius.`,
            output: {
                schema: WeatherDataSchema,
            },
        });
        
        if (!output) {
            return { error: 'Could not retrieve weather data using AI.' };
        }
        
        return output;

    } catch (error) {
        console.error('Failed to fetch weather data via AI:', error);
        const errorMessage = (error as Error).message || 'An unknown error occurred.';
        
        // Check for common API key errors from Genkit/Google AI
        if (errorMessage.includes('API key') || errorMessage.includes('permission')) {
             return { error: 'Google AI API key is not configured or is invalid.' };
        }

        return { error: 'Failed to connect to AI weather service.' };
    }
}
