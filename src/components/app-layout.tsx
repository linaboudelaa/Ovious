
"use client";

import { useState, useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/header';
import { Skeleton } from './ui/skeleton';

export function AppLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const hasCompletedOnboarding = localStorage.getItem('hasCompletedOnboarding');
    if (!hasCompletedOnboarding) {
      router.replace('/');
    } else {
      setIsVerified(true);
    }
  }, [router]);

  if (!isVerified) {
    // Show a loading skeleton to prevent page content from flashing.
    // The Header component, which depends on user state, is intentionally not
    // rendered until client-side verification is complete. This avoids build errors.
    return (
        <div className="flex min-h-screen w-full flex-col">
            <header className="sticky top-0 z-40 w-full border-b bg-primary/5">
                 <div className="container mx-auto flex h-16 items-center justify-between space-x-4 px-4">
                    <Skeleton className="h-10 w-36" />
                    <Skeleton className="h-10 w-10 rounded-full" />
                </div>
            </header>
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-6xl">
                    <div className="space-y-4 mb-8">
                        <Skeleton className="h-10 w-1/3" />
                        <Skeleton className="h-6 w-1/2" />
                    </div>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <Skeleton className="h-64 rounded-lg lg:col-span-2" />
                        <Skeleton className="h-64 rounded-lg" />
                        <Skeleton className="h-64 rounded-lg" />
                        <Skeleton className="h-64 rounded-lg" />
                        <Skeleton className="h-64 rounded-lg" />
                    </div>
                </div>
            </main>
        </div>
    );
  }

  // Once verified, render the full layout with the user-aware header.
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-6xl">
          {children}
        </div>
      </main>
    </div>
  );
}
