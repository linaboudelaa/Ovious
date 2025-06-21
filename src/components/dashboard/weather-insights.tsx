"use client";

import { useState, useEffect } from 'react';
import { Cloudy, Thermometer, Loader2, Info, MapPin, Frown } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getWeatherInsights, GetWeatherInsightsOutput } from '@/ai/flows/get-weather-insights';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type WeatherState = 
    | { status: 'loading' }
    | { status: 'error'; message: string }
    | { status: 'success'; data: GetWeatherInsightsOutput };

export function WeatherInsights() {
  const [weatherState, setWeatherState] = useState<WeatherState>({ status: 'loading' });

  useEffect(() => {
    async function fetchWeather() {
        // Use mock coordinates as browser geolocation is not used in this sample.
        const mockCoords = { lat: 51.5074, lon: -0.1278 }; // London coordinates
        try {
          const result = await getWeatherInsights(mockCoords);
          if (result.error) {
              setWeatherState({ status: 'error', message: result.error });
          } else {
              setWeatherState({ status: 'success', data: result });
          }
        } catch (error) {
          console.error(error);
          setWeatherState({ status: 'error', message: 'Failed to fetch weather insights.' });
        }
    }
    
    fetchWeather();
  }, []); // Run once on mount


  const renderContent = () => {
    switch (weatherState.status) {
        case 'loading':
            return (
                <div className="flex flex-col items-center justify-center p-6 text-center space-y-2">
                    <Loader2 className="h-8 w-8 animate-spin text-accent" />
                    <p className="text-muted-foreground">Fetching local weather...</p>
                </div>
            );
        case 'error':
             if (weatherState.message.includes('API key')) {
                return (
                    <Alert variant="destructive">
                        <Info className="h-4 w-4" />
                        <AlertTitle>Configuration Needed</AlertTitle>
                        <AlertDescription>
                            The OpenWeatherMap API key is missing. Please add `OPENWEATHER_API_KEY` to your `.env` file to enable this feature. You can get a free key from openweathermap.org.
                        </AlertDescription>
                    </Alert>
                );
             }
            return (
                <div className="flex flex-col items-center justify-center p-6 text-center space-y-2 text-destructive">
                    <Frown className="h-8 w-8" />
                    <p className="font-semibold">Weather Unavailable</p>
                    <p className="text-sm">{weatherState.message}</p>
                </div>
            );
        case 'success':
            const { data: weather } = weatherState;
            return (
              <>
                <div className="flex items-center justify-between rounded-lg bg-accent/10 p-4">
                  <div>
                    <p className="font-bold text-lg capitalize">{weather.description}</p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{weather.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-2xl">{Math.round(weather.temperature)}°C</p>
                    <p className="text-sm text-muted-foreground">Humidity: {weather.humidity}%</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Thermometer className="h-5 w-5 mt-1 shrink-0 text-accent-foreground/80"/>
                  <p className="text-sm text-muted-foreground">
                    {weather.insight}
                  </p>
                </div>
              </>
            );
    }
  }


  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-accent/20 rounded-full">
            <Cloudy className="h-6 w-6 text-accent" />
          </div>
          <div>
            <CardTitle className="font-headline text-xl">Local Weather</CardTitle>
            <CardDescription>Based on a sample location</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 min-h-[220px] flex flex-col justify-center">
        {renderContent()}
      </CardContent>
    </Card>
  );
}
