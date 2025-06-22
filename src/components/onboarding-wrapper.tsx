"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { OnboardingFlow } from '@/components/onboarding-flow';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export function OnboardingWrapper() {
  const router = useRouter();
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    // Check if the user has already completed onboarding.
    // If so, they shouldn't be here. Redirect them to the dashboard.
    const hasCompletedOnboarding = localStorage.getItem('hasCompletedOnboarding');
    if (hasCompletedOnboarding) {
      router.replace('/dashboard');
    } else {
      // User has not completed onboarding, so they are allowed to be here.
      setIsVerified(true);
    }
  }, [router]);

  if (!isVerified) {
    // Show a loading skeleton while we verify.
    return (
      <Card className="w-full max-w-lg shadow-2xl">
        <CardHeader>
          <Skeleton className="h-24 w-24 mx-auto rounded-full" />
          <Skeleton className="h-8 w-1/2 mx-auto mt-4" />
          <Skeleton className="h-4 w-3/4 mx-auto" />
          <Skeleton className="h-4 w-full mt-4" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return <OnboardingFlow />;
}
