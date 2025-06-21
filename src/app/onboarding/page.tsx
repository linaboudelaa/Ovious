import { OnboardingWrapper } from '@/components/onboarding-wrapper';

export default async function OnboardingPage({ searchParams }: { searchParams?: { [key: string]: string | string[] | undefined } }) {
  const authError = typeof searchParams?.error_description === 'string' ? searchParams.error_description : undefined;
  
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <OnboardingWrapper authError={authError} />
    </main>
  );
}
