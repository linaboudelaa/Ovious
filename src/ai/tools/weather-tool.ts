'use server';
/**
 * @fileOverview A Genkit tool for fetching weather data.
 */

import { ai } from '@/ai/genkit';
import { getWeather } from '@/services/weather';
import { z } from 'zod';

export const getWeatherTool = ai.defineTool(
  {
    name: 'getWeatherForLocation',
    description: "Gets the current weather for a specified location. Use this to get context about the user's environment.",
    inputSchema: z.object({
        location: z.string().describe('The city name, e.g., "San Francisco".'),
    }),
    outputSchema: z.string().describe("A summary of the weather conditions including temperature, description, and humidity."),
  },
  async ({ location }) => {
    try {
      const weather = await getWeather({ location });
      if ('error' in weather) {
        return `Could not retrieve weather: ${weather.error}`;
      }
      return `Current weather in ${location}: ${weather.main.temp}°C, ${weather.weather[0].description}, Humidity: ${weather.main.humidity}%.`;
    } catch (error) {
      console.error('Tool error fetching weather:', error);
      return 'Could not retrieve weather data due to a system error.';
    }
  }
);
