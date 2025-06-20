import Link from 'next/link';
import { AppLayout } from '@/components/app-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SmartRecommendations } from '@/components/dashboard/smart-recommendations';
import { SymptomLogger } from '@/components/dashboard/symptom-logger';
import { WeatherInsights } from '@/components/dashboard/weather-insights';
import { DiagnosisCard } from '@/components/dashboard/diagnosis-card';

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="space-y-4 mb-8">
        <h1 className="text-3xl font-bold font-headline">Your Dashboard</h1>
        <p className="text-muted-foreground">
          Here's your personalized health overview for today.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <SmartRecommendations />
        </div>
        
        <WeatherInsights />

        <div className="lg:col-span-2">
          <SymptomLogger />
        </div>
        
        <DiagnosisCard />
      </div>
    </AppLayout>
  );
}
