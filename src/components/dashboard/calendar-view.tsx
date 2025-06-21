import { CalendarIcon, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getTodaysCalendarEvents, CalendarEvent } from '@/services/calendar';
import { format } from 'date-fns';

function formatEventTime(start: string, end: string): string {
    const startDate = new Date(start);
    const endDate = new Date(end);

    // Check if it's an all-day event
    if (start.indexOf('T') === -1) {
        return "All day";
    }

    return `${format(startDate, 'h:mm a')} - ${format(endDate, 'h:mm a')}`;
}

export async function CalendarView() {
    const events = await getTodaysCalendarEvents();

    const credentialsMissing = !process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET || !process.env.GOOGLE_REFRESH_TOKEN;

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
                {credentialsMissing ? (
                     <div className="h-full flex flex-col items-center justify-center text-center bg-muted/50 rounded-lg p-4">
                        <AlertTriangle className="h-8 w-8 text-muted-foreground mb-2" />
                        <p className="font-semibold">Calendar Not Connected</p>
                        <p className="text-sm text-muted-foreground">Please configure Google Calendar API credentials in your .env file.</p>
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
                    <div className="h-full flex items-center justify-center text-center bg-muted/50 rounded-lg">
                        <p className="text-muted-foreground">No events scheduled for today.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
