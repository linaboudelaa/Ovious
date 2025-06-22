"use client";

import { useEffect, useState } from 'react';
import { Lightbulb, CalendarCheck, Loader2, PartyPopper, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getUpcomingEventTips, UpcomingEventTipsOutput } from '@/ai/flows/upcoming-event-tips';
import { Skeleton } from '@/components/ui/skeleton';

type EventTipsState = 
    | { status: 'loading' }
    | { status: 'error'; message: string }
    | { status: 'success'; data: UpcomingEventTipsOutput };


export function UpcomingEventTips() {
    const [state, setState] = useState<EventTipsState>({ status: 'loading' });

    useEffect(() => {
        async function fetchTips() {
            // Use mock coordinates as browser geolocation is not used in this sample.
            const mockCoords = { lat: 51.5074, lon: -0.1278 }; // London
            try {
              const result = await getUpcomingEventTips(mockCoords);
              setState({ status: 'success', data: result });
            } catch (error) {
              console.error(error);
              setState({ status: 'error', message: 'Could not load event tips.' });
            }
        }
        fetchTips();
    }, []);

  const renderContent = () => {
    switch (state.status) {
        case 'loading':
            return (
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="space-y-2">
                             <Skeleton className="h-5 w-48" />
                             <Skeleton className="h-4 w-32" />
                        </div>
                    </div>
                    <div className="space-y-2 pl-6">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                </div>
            );
        case 'error':
            return (
                <p className="text-destructive text-center">{state.message}</p>
            );
        case 'success':
            const { data } = state;
            if (!data.hasEvent) {
                return (
                     <div className="text-center space-y-2 flex flex-col items-center justify-center h-full">
                        <PartyPopper className="h-10 w-10 text-primary" />
                        <div>
                            <p className="font-semibold">{data.eventTitle}</p>
                            <p className="text-sm text-muted-foreground">{data.eventTime}</p>
                        </div>
                        <ul className="text-sm text-muted-foreground list-disc list-inside pt-2">
                            {data.tips.map((tip, index) => <li key={index}>{tip}</li>)}
                        </ul>
                    </div>
                )
            }
            return (
                <div className="space-y-4">
                    <div className="flex items-start gap-4">
                        <div className="p-2 bg-primary/10 rounded-full mt-1">
                            <CalendarCheck className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <p className="font-semibold text-lg">{data.eventTitle}</p>
                            <p className="text-sm text-muted-foreground">{data.eventTime}</p>
                        </div>
                    </div>
                    <ul className="space-y-3">
                        {data.tips.map((tip, index) => (
                             <li key={index} className="flex items-start gap-3">
                                <Lightbulb className="h-5 w-5 mt-0.5 text-primary/80 shrink-0" />
                                <p className="text-sm text-primary-foreground/90">{tip}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            )
    }
  }

  return (
    <Card className="shadow-lg h-full">
        <CardHeader>
            <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-full">
                    <Zap className="h-6 w-6 text-primary" />
                </div>
                <div>
                    <CardTitle className="font-headline text-xl">Event Prep</CardTitle>
                    <CardDescription>AI tips for your next event</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent>
            {renderContent()}
        </CardContent>
    </Card>
  );
}
