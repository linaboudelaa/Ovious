
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

export default function AuthCompletePage() {
  const router = useRouter();

  useEffect(() => {
    // This page acts as a client-side router after server-side OAuth.
    // It checks if the user has completed onboarding and redirects them
    // to the correct page.
    const hasCompletedOnboarding = localStorage.getItem('hasCompletedOnboarding');
    if (hasCompletedOnboarding) {
      router.replace('/dashboard');
    } else {
      // Set a temporary flag to indicate the user has authenticated and can proceed to onboarding.
      // This prevents direct access to the /onboarding route.
      sessionStorage.setItem('authFlowCompleted', 'true');
      router.replace('/onboarding');
    }
  }, [router]);

  // Display a loading skeleton while the redirect is happening.
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background p-8">
      <div className="w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-center">Finalizing authentication...</h1>
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-10 w-24" />
      </div>
    </div>
  );
}
