import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t bg-background/50">
      <div className="container mx-auto flex h-16 items-center justify-center space-x-6 px-4 text-sm text-muted-foreground">
        <Link href="/terms-of-service" className="transition-colors hover:text-primary">
          Terms of Service
        </Link>
        <Link href="/privacy-policy" className="transition-colors hover:text-primary">
          Privacy Policy
        </Link>
      </div>
    </footer>
  );
}
