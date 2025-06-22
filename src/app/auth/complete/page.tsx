
"use client";

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

// This forces the page to be rendered dynamically. It relies on URL search params
// and client-side storage, so it cannot be statically built.
export const dynamic = 'force-dynamic';


function AuthCompleteContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // This page acts as a client-side router after server-side OAuth.
    // It captures user info from the URL, saves it, and then redirects.
    const name = searchParams.get('name');
    const email = searchParams.get('email');
    const picture = searchParams.get('picture');

    if (name && email && picture) {
      const user = { name, email, picture };
      localStorage.setItem('user', JSON.stringify(user));
    }
    
    // Set a temporary flag to indicate the user has authenticated and can proceed to onboarding.
    // This prevents direct access to the /onboarding route.
    sessionStorage.setItem('authFlowCompleted', 'true');

    const hasCompletedOnboarding = localStorage.getItem('hasCompletedOnboarding');
    if (hasCompletedOnboarding) {
      router.replace('/dashboard');
    } else {
      router.replace('/onboarding');
    }
  }, [router, searchParams]);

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

// Wrap the main content in a Suspense boundary to allow useSearchParams to work correctly.
export default function AuthCompletePage() {
    return (
        <Suspense fallback={
            <div className="flex h-screen w-full items-center justify-center bg-background p-8">
                <div className="w-full max-w-md space-y-4">
                    <h1 className="text-2xl font-bold text-center">Finalizing authentication...</h1>
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-10 w-24" />
                </div>
            </div>
        }>
            <AuthCompleteContent />
        </Suspense>
    )
}
