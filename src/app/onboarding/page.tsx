import { OnboardingWrapper } from '@/components/onboarding-wrapper';

// This forces the page to be rendered dynamically. It relies on client-side
// storage and should not be pre-rendered at build time.
export const dynamic = 'force-dynamic';

export default function OnboardingPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <OnboardingWrapper />
    </main>
  );
}
