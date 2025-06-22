"use client";

import Link from 'next/link';
import { LogoIcon } from './logo-icon';
import { UserNav } from './user-nav';
import { useUser } from '@/hooks/use-user';

export function Header() {
  const { user } = useUser();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-primary/5 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between space-x-4 px-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <LogoIcon className="h-10 w-10" />
          <span className="text-xl font-bold text-primary-foreground font-headline tracking-tight">
            FeminaHealth AI
          </span>
        </Link>
        
        {user && <UserNav />}
      </div>
    </header>
  );
}
