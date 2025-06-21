'use server';
/**
 * @fileOverview A service for fetching data from the OpenWeatherMap API.
 */

interface WeatherData {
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

/**
 * Fetches current weather for a given location.
 * @param location The city name to fetch weather for.
 * @returns A promise that resolves to the weather data or an error object.
 */
export async function getWeather(location: string): Promise<WeatherData | WeatherError> {
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey) {
        console.error('OpenWeatherMap API key is missing.');
        // This error is thrown on the server and caught by the calling flow,
        // which then returns a user-friendly error to the client.
        throw new Error('Server configuration error: OpenWeatherMap API key is not configured.');
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            console.error(`OpenWeatherMap API error: ${data.message}`);
            return { error: `Could not find weather for "${location}". Please check the city name.` };
        }
        
        const weatherData: WeatherData = {
            weather: data.weather,
            main: data.main
        };
        
        return weatherData;
    } catch (error) {
        console.error('Failed to fetch weather data:', error);
        return { error: 'Failed to connect to weather service.' };
    }
}
