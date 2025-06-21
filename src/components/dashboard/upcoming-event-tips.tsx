"use client";

import { useEffect, useState } from 'react';
import { CalendarClock, Lightbulb, Loader2, Frown, Info } from 'lucide-react';
import { getUpcomingEventTips, UpcomingEventTipsOutput } from '@/ai/flows/upcoming-event-tips';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type State = 
    | { status: 'loading' }
    | { status: 'error'; message: string }
    | { status: 'success'; data: UpcomingEventTipsOutput };


export function UpcomingEventTips() {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    async function fetchTips() {
        // Use mock coordinates as browser geolocation is not used in this sample.
        const mockCoords = { lat: 51.5074, lon: -0.1278 }; // London coordinates
        try {
            const result = await getUpcomingEventTips(mockCoords);
            setState({ status: 'success', data: result });
        } catch (error) {
            console.error("Failed to get event tips:", error);
            const errorMessage = (error as Error).message;
             if (errorMessage.includes('API key')) {
                setState({ status: 'error', message: 'OpenWeatherMap API key is missing.' });
             } else {
                setState({ status: 'error', message: "Could not load tips at this time." });
             }
        }
    }
    
    fetchTips();
  }, []);

  const renderContent = () => {
    switch (state.status) {
        case 'loading':
            return (
                <div className="space-y-4">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <div className="space-y-2 pt-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </div>
                </div>
            );
        case 'error':
            if (state.message.includes('API key')) {
                return (
                    <Alert variant="destructive">
                        <Info className="h-4 w-4" />
                        <AlertTitle>Configuration Needed</AlertTitle>
                        <AlertDescription>
                           The OpenWeatherMap API key is missing. Please add it to your `.env` file to enable weather-based tips.
                        </AlertDescription>
                    </Alert>
                );
             }
            return (
                <div className="flex flex-col items-center justify-center p-4 text-center space-y-2 text-destructive">
                    <Frown className="h-8 w-8" />
                    <p className="font-semibold">Tips Unavailable</p>
                    <p className="text-sm">{state.message}</p>
                </div>
            );
        case 'success':
            if (!state.data) return null;
            const { eventTitle, eventTime, tips, hasEvent } = state.data;
            return (
                <div>
                     <Alert className="mb-4">
                        <Info className="h-4 w-4" />
                        <AlertTitle>Developer Note</AlertTitle>
                        <AlertDescription>
                            This component uses sample calendar data and a fixed location (London) for weather to demonstrate functionality.
                        </AlertDescription>
                    </Alert>
                    <div className="mt-4">
                        <p className={`font-bold text-lg ${!hasEvent ? 'text-muted-foreground' : 'text-primary'}`}>{eventTitle}</p>
                        <p className="text-sm text-muted-foreground">{eventTime}</p>
                    </div>
                    {tips && tips.length > 0 && (
                        <div className="flex items-start gap-3 text-primary-foreground/90">
                            <Lightbulb className="h-5 w-5 mt-1 shrink-0 text-primary"/>
                            <ul className="space-y-2 list-disc pl-5 text-sm">
                                {tips.map((tip, index) => (
                                    <li key={index}>{tip}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            );
    }
  }

  return (
    <Card className="shadow-lg h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-full">
            <CalendarClock className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle className="font-headline text-xl">Event Prep</CardTitle>
            <CardDescription>Health tips for what's next</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-center">
        {renderContent()}
      </CardContent>
    </Card>
  );
}
