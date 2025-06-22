import Link from 'next/link';
import { AppLayout } from '@/components/app-layout';
import { SmartRecommendations } from '@/components/dashboard/smart-recommendations';
import { SymptomLogger } from '@/components/dashboard/symptom-logger';
import { WeatherInsights } from '@/components/dashboard/weather-insights';
import { DiagnosisCard } from '@/components/dashboard/diagnosis-card';
import { CalendarView } from '@/components/dashboard/calendar-view';
import { UpcomingEventTips } from '@/components/dashboard/upcoming-event-tips';

// This forces the page to be rendered dynamically on the server at request time.
// It prevents a build failure caused by trying to fetch user-specific data at build time.
export const dynamic = 'force-dynamic';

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

        <UpcomingEventTips />

        <SymptomLogger />
        
        <CalendarView />
        
        <DiagnosisCard />
      </div>
    </AppLayout>
  );
}
