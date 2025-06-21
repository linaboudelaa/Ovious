import { CalendarIcon, Info } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { format } from 'date-fns';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getTodaysCalendarEvents } from '@/services/calendar';

function formatEventTime(start: string, end: string): string {
    const startDate = new Date(start);
    const endDate = new Date(end);

    if (start.indexOf('T') === -1) {
        return "All day";
    }

    return `${format(startDate, 'h:mm a')} - ${format(endDate, 'h:mm a')}`;
}

export async function CalendarView() {
    const events = await getTodaysCalendarEvents();

    return (
        <Card className="shadow-lg h-full flex flex-col">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/20 rounded-full">
                        <CalendarIcon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                        <CardTitle className="font-headline text-xl">Today's Schedule</CardTitle>
                        <CardDescription>Sample calendar data</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col gap-4">
                 <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>Developer Note</AlertTitle>
                    <AlertDescription>
                        Live Google Calendar connection is disabled in this environment. This component displays sample data for demonstration purposes.
                    </AlertDescription>
                </Alert>
                
                {events.length > 0 ? (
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
