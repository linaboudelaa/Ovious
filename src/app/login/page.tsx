
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

// This forces the page to be rendered dynamically.
// It's a redirect page and should not be statically built.
export const dynamic = 'force-dynamic';

// This page just redirects to the root, which is now the main welcome/login page.
// This prevents any old bookmarks or links to /login from breaking.
export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/');
  }, [router]);

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background p-8">
      <div className="w-full max-w-md space-y-4">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-10 w-24" />
      </div>
    </div>
  );
}
