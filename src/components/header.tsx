import { HeartPulse } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-primary/5 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center space-x-4 px-4 sm:justify-between sm:space-x-0">
        <Link href="/dashboard" className="flex items-center gap-2">
          <HeartPulse className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold text-primary-foreground font-headline tracking-tight">
            FeminaHealth AI
          </span>
        </Link>
      </div>
    </header>
  );
}
