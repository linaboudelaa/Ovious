"use client";

import { useState, useEffect } from 'react';
import { Cloudy, Thermometer, Loader2, Info } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { getWeatherInsights, GetWeatherInsightsOutput } from '@/ai/flows/get-weather-insights';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function WeatherInsights() {
  const { toast } = useToast();
  const [location, setLocation] = useState('New York');
  const [weather, setWeather] = useState<GetWeatherInsightsOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [apiKeyMissing, setApiKeyMissing] = useState(false);

  const handleFetchWeather = async (loc: string) => {
    if (!loc) {
      toast({
        title: "Location needed",
        description: "Please enter a city name.",
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    setWeather(null);
    setApiKeyMissing(false);
    try {
      const result = await getWeatherInsights({ location: loc });
      if (result.error) {
          if (result.error.includes('API key')) {
              setApiKeyMissing(true);
          } else {
             toast({
                title: "Error",
                description: result.error,
                variant: "destructive",
            });
          }
      } else {
        setWeather(result);
      }
    } catch (error) {
      console.error(error);
      const errorMessage = (error as Error).message;
       if (errorMessage.includes('API key')) {
         setApiKeyMissing(true);
      } else {
        toast({
            title: "Failed to fetch weather",
            description: "Could not retrieve weather insights. Please try again later.",
            variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleFetchWeather('New York');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleFetchWeather(location);
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-accent/20 rounded-full">
            <Cloudy className="h-6 w-6 text-accent" />
          </div>
          <div>
            <CardTitle className="font-headline text-xl">Weather Insights</CardTitle>
            <CardDescription>Real-time weather data & insights</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input 
            placeholder="Enter city name..." 
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            disabled={loading}
          />
          <Button type="submit" disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : 'Get'}
          </Button>
        </form>

        {loading && (
            <div className="flex items-center justify-center p-6">
                <Loader2 className="h-8 w-8 animate-spin text-accent" />
            </div>
        )}

        {apiKeyMissing && (
            <Alert variant="destructive">
                <Info className="h-4 w-4" />
                <AlertTitle>Configuration Needed</AlertTitle>
                <AlertDescription>
                    The OpenWeatherMap API key is missing. Please add `OPENWEATHER_API_KEY` to your `.env` file to enable this feature. You can get a free key from openweathermap.org.
                </AlertDescription>
            </Alert>
        )}

        {weather && !loading && (
          <>
            <div className="flex items-center justify-between rounded-lg bg-accent/10 p-4">
              <div>
                <p className="font-bold text-lg capitalize">{weather.description}</p>
                <p className="text-sm text-muted-foreground">in {location}</p>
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
        )}
      </CardContent>
    </Card>
  );
}
