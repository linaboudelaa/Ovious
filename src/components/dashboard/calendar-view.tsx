import { CalendarIcon, AlertTriangle, LinkIcon, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getTodaysCalendarEvents } from '@/services/calendar';
import { format } from 'date-fns';
import { getSession } from '@/lib/session';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { getGoogleAuthConfig } from '@/services/google-client';

function formatEventTime(start: string, end: string): string {
    const startDate = new Date(start);
    const endDate = new Date(end);

    if (start.indexOf('T') === -1) {
        return "All day";
    }

    return `${format(startDate, 'h:mm a')} - ${format(endDate, 'h:mm a')}`;
}

export async function CalendarView() {
    const { isConfigured } = getGoogleAuthConfig();
    if (!isConfigured) {
      return (
        <Card className="shadow-lg h-full flex flex-col">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-destructive/20 rounded-full">
                        <AlertTriangle className="h-6 w-6 text-destructive" />
                    </div>
                    <div>
                        <CardTitle className="font-headline text-xl">Calendar Not Configured</CardTitle>
                        <CardDescription>Application credentials are missing</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center">
                 <div className="h-full flex flex-col items-center justify-center text-center bg-muted/50 rounded-lg p-4">
                    <p className="font-semibold">Action Required by Developer</p>
                    <p className="text-sm text-muted-foreground">The application's Google credentials must be configured in the .env file.</p>
                </div>
            </CardContent>
        </Card>
      )
    }

    const session = await getSession();

    if (!session) {
      return (
        <Card className="shadow-lg h-full flex flex-col">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/20 rounded-full">
                        <CalendarIcon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                        <CardTitle className="font-headline text-xl">Today's Schedule</CardTitle>
                        <CardDescription>Connect your Google Calendar</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center">
                 <div className="h-full flex flex-col items-center justify-center text-center bg-muted/50 rounded-lg p-4">
                    <LinkIcon className="h-8 w-8 text-muted-foreground mb-2" />
                    <p className="font-semibold">Connect Your Calendar</p>
                    <p className="text-sm text-muted-foreground mb-4">See your daily schedule here and get smarter insights.</p>
                    <Button asChild>
                        <Link href="/api/auth/google">Connect Now</Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
      );
    }
    
    let events: any[] = [];
    let fetchError = false;
    try {
        events = await getTodaysCalendarEvents();
    } catch (error) {
        console.error("Calendar fetch error:", error);
        fetchError = true;
    }

    return (
        <Card className="shadow-lg h-full flex flex-col">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/20 rounded-full">
                        <CalendarIcon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                        <CardTitle className="font-headline text-xl">Today's Schedule</CardTitle>
                        <CardDescription>Events from your Google Calendar</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow">
                 {fetchError ? (
                    <div className="h-full flex flex-col items-center justify-center text-center bg-destructive/10 rounded-lg p-4">
                        <AlertTriangle className="h-8 w-8 text-destructive/80 mb-2" />
                        <p className="font-semibold">Calendar Sync Failed</p>
                        <p className="text-sm text-muted-foreground mb-4">We couldn't fetch your calendar data. Please try reconnecting your account.</p>
                        <Button asChild variant="destructive">
                            <Link href="/api/auth/google">Reconnect Account</Link>
                        </Button>
                    </div>
                ) : events.length > 0 ? (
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
                ) : (
                    <div className="h-full flex items-center justify-center text-center bg-muted/50 rounded-lg p-6">
                        <p className="text-muted-foreground">No events scheduled for today.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
