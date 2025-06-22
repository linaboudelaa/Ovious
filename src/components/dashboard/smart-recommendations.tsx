"use client";

import { useEffect, useState } from 'react';
import { Bot, Sparkles } from 'lucide-react';
import { personalizedHealthTips, PersonalizedHealthTipsOutput } from '@/ai/flows/personalized-health-tips';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function SmartRecommendations() {
  const [recommendations, setRecommendations] = useState<PersonalizedHealthTipsOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getTips() {
      setLoading(true);
      
      // Build a detailed user context string from localStorage
      let userContext = "The user has provided the following information about their health.";

      // 1. Get Onboarding Data
      try {
        const onboardingDataRaw = localStorage.getItem('onboardingData');
        if (onboardingDataRaw) {
          const onboardingData = JSON.parse(onboardingDataRaw);
          if (onboardingData.conditions?.length > 0) {
              userContext += `\n- Known Conditions: ${onboardingData.conditions.join(', ')}.`;
          }
          if (onboardingData.cycleStage) {
              userContext += `\n- Current Cycle Stage: ${onboardingData.cycleStage}.`;
          }
        }
      } catch (e) {
        console.error("Could not parse onboarding data from localStorage", e);
      }

      // 2. Get Symptom Logs
      try {
        const symptomLogsRaw = localStorage.getItem('symptomLogs');
        if (symptomLogsRaw) {
            const symptomLogs: { symptoms: string; intensity: number; date: string }[] = JSON.parse(symptomLogsRaw);
            if (symptomLogs.length > 0) {
                // Get last 5 symptoms for brevity and relevance
                const recentSymptoms = symptomLogs.slice(-5).map((log) => 
                    `'${log.symptoms}' (Intensity: ${log.intensity}/10) on ${new Date(log.date).toLocaleDateString()}`
                ).join('; ');
                userContext += `\n- Recently Logged Symptoms: ${recentSymptoms}.`;
            }
        }
      } catch(e) {
          console.error("Could not parse symptom logs from localStorage", e);
      }

      // In a real app, location would come from user settings or browser API.
      const location = 'London';
      
      try {
        const result = await personalizedHealthTips({ userContext, location });
        setRecommendations(result);
      } catch (error) {
        console.error("Failed to get health tips:", error);
        setRecommendations({ recommendations: ["Could not load recommendations at this time. This may be due to a missing Google API key in the .env file."] });
      } finally {
        setLoading(false);
      }
    }
    getTips();
  }, []);

  return (
    <Card className="h-full shadow-lg bg-primary/10 border-primary/20">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-full">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle className="font-headline text-xl">Health Insights</CardTitle>
            <CardDescription>Personalized tips based on your logs</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        ) : (
          <div className="flex items-start gap-3 text-primary-foreground/90">
             <Bot className="h-5 w-5 mt-1 shrink-0 text-primary"/>
             <ul className="space-y-2 list-disc pl-5 text-sm md:text-base">
                {recommendations?.recommendations?.map((tip, index) => (
                    <li key={index}>{tip}</li>
                ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
