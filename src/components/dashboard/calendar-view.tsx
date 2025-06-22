"use client";

import { useEffect, useState } from 'react';
import { CalendarIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getTodaysCalendarEvents, type CalendarEvent } from '@/services/calendar';
import { format } from 'date-fns';

function formatEventTime(start: string, end: string): string {
    try {
        const startDate = new Date(start);
        const endDate = new Date(end);

        // Handle all-day events, which don't have a 'T' in their date string.
        if (start.indexOf('T') === -1) {
            return "All day";
        }

        return `${format(startDate, 'h:mm a')} - ${format(endDate, 'h:mm a')}`;
    } catch (e) {
        console.error("Invalid date format for event", { start, end });
        return "Invalid time";
    }
}

export function CalendarView() {
    const [events, setEvents] = useState<CalendarEvent[] | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchEvents() {
            try {
                const fetchedEvents = await getTodaysCalendarEvents();
                setEvents(fetchedEvents);
            } catch (error) {
                console.error("Failed to fetch calendar events:", error);
                setEvents([]); // Set to empty array on error to show 'no events' message
            } finally {
                setLoading(false);
            }
        }
        fetchEvents();
    }, []);

    const renderContent = () => {
        if (loading) {
            return (
                <div className="space-y-4">
                    <div className="flex items-start gap-3">
                        <Skeleton className="w-2 h-10 mt-1 rounded-full" />
                        <div className="w-full space-y-2">
                            <Skeleton className="h-5 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    </div>
                     <div className="flex items-start gap-3">
                        <Skeleton className="w-2 h-10 mt-1 rounded-full" />
                        <div className="w-full space-y-2">
                            <Skeleton className="h-5 w-2/3" />
                            <Skeleton className="h-4 w-1/3" />
                        </div>
                    </div>
                </div>
            );
        }

        if (events && events.length > 0) {
            return (
                <ul className="space-y-3">
                    {events.map((event, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-2 h-10 mt-1 bg-accent rounded-full" />
                            <div>
                                <p className="font-semibold">{event.summary}</p>
                                <p className="text-sm text-muted-foreground">
                                    {formatEventTime(event.start, event.end)}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            );
        }

        return (
            <div className="h-full flex items-center justify-center text-center bg-muted/50 rounded-lg p-6">
                <p className="text-muted-foreground">No events scheduled for today.</p>
            </div>
        );
    };

    return (
        <Card className="shadow-lg h-full flex flex-col">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/20 rounded-full">
                        <CalendarIcon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                        <CardTitle className="font-headline text-xl">Today's Schedule</CardTitle>
                        <CardDescription>Your events from Google Calendar</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-center">
                {renderContent()}
            </CardContent>
        </Card>
    );
}
