
import { Calendar, Info } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getThisMonthCalendarEvents } from '@/services/calendar';
import { format } from 'date-fns';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function formatEventDateTime(start: string): string {
    const startDate = new Date(start);
    // Format: "Wednesday, June 26 at 5:30 PM"
    return format(startDate, "EEEE, MMMM do 'at' h:mm a");
}

export async function UpcomingEventTips() {
    const events = await getThisMonthCalendarEvents();

    return (
        <Card className="shadow-lg h-full flex flex-col">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                        <Calendar className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="font-headline text-xl">Upcoming This Month</CardTitle>
                        <CardDescription>Your future sample events</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col gap-4">
                 <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>Developer Note</AlertTitle>
                    <AlertDescription>
                        This component displays sample calendar data for demonstration.
                    </Description>
                </Alert>
                
                {events.length > 0 ? (
                    <ul className="space-y-3">
                        {events.map((event, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <div className="flex-shrink-0 w-2 h-10 mt-1 bg-primary rounded-full" />
                                <div>
                                    <p className="font-semibold">{event.summary}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {formatEventDateTime(event.start)}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="h-full flex items-center justify-center text-center bg-muted/50 rounded-lg p-6">
                        <p className="text-muted-foreground">No upcoming events found for this month.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
