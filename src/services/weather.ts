'use server';
/**
 * @fileOverview A service for fetching data from the OpenWeatherMap API.
 * In this environment, it can return mock data if an API key is not available.
 */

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

interface WeatherError {
    error: string;
}

type WeatherInput = { location: string } | { lat: number; lon: number };

/**
 * Fetches current weather for a given location (by city name or coordinates).
 * NOTE: This function returns mock data for "London" if the OPENWEATHER_API_KEY
 * is not set in the .env file. This allows development without a live API key.
 * @param input An object containing either a `location` string or `lat` and `lon` numbers.
 * @returns A promise that resolves to the weather data or an error object.
 */
export async function getWeather(input: WeatherInput): Promise<WeatherData | WeatherError> {
    const apiKey = process.env.OPENWEATHER_API_KEY;

    // If no API key is present, return mock data to allow the app to function.
    if (!apiKey) {
        console.log("OpenWeatherMap API key not found. Returning mock weather data.");
        return {
            name: "London (Sample)",
            weather: [{ description: "clear sky" }],
            main: {
                temp: 18,
                humidity: 65,
            },
        };
    }

    // If a key is present, attempt to fetch live data.
    const url = 'location' in input
        ? `https://api.openweathermap.org/data/2.5/weather?q=${input.location}&appid=${apiKey}&units=metric`
        : `https://api.openweathermap.org/data/2.5/weather?lat=${input.lat}&lon=${input.lon}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            const locationIdentifier = 'location' in input ? `"${input.location}"` : `the specified coordinates`;
            console.error(`OpenWeatherMap API error: ${data.message}`);
            return { error: `Could not find weather for ${locationIdentifier}. Please check the location.` };
        }
        
        const weatherData: WeatherData = {
            name: data.name,
            weather: data.weather,
            main: data.main
        };
        
        return weatherData;
    } catch (error) {
        console.error('Failed to fetch weather data:', error);
        return { error: 'Failed to connect to weather service.' };
    }
}
