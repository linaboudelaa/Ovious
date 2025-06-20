import { Cloudy, Thermometer } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function WeatherInsights() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/20 rounded-full">
                <Cloudy className="h-6 w-6 text-accent" />
            </div>
            <div>
              <CardTitle className="font-headline text-xl">Weather Insights</CardTitle>
              <CardDescription>Based on your location</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between rounded-lg bg-accent/10 p-4">
          <div>
            <p className="font-bold text-lg">Rainy & Cooler</p>
            <p className="text-sm text-muted-foreground">Low pressure tomorrow</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-2xl">15°C</p>
            <p className="text-sm text-muted-foreground">Humidity: 85%</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
            <Thermometer className="h-5 w-5 mt-1 shrink-0 text-accent-foreground/80"/>
            <p className="text-sm text-muted-foreground">
              Low pressure can sometimes increase inflammation. Consider gentle stretches and packing warm layers if you're heading out.
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
