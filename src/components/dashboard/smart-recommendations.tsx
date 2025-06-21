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
      // In a real app, location would come from user settings or browser API.
      // The AI will use this location to fetch weather via a tool.
      const mockInput = {
        symptoms: 'Logged fatigue twice, bloating once in the last week.',
        location: 'London',
      };
      try {
        const result = await personalizedHealthTips(mockInput);
        setRecommendations(result);
      } catch (error) {
        console.error("Failed to get health tips:", error);
        setRecommendations({ recommendations: ["Could not load recommendations at this time. This may be due to a missing OpenWeatherMap API key in the .env file."] });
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
            <CardDescription>Personalized tips for your day</CardDescription>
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
