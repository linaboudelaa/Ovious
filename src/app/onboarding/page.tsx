import { OnboardingFlow } from '@/components/onboarding-flow';

export default function OnboardingPage() {
  const isGoogleAuthEnabled = !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GOOGLE_REDIRECT_URI);

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <OnboardingFlow isGoogleAuthEnabled={isGoogleAuthEnabled} />
    </main>
  );
}
