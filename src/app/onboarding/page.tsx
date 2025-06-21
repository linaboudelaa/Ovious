import { OnboardingFlow } from '@/components/onboarding-flow';
import { getGoogleAuthConfig } from '@/services/google-client';

export default function OnboardingPage() {
  const { isConfigured } = getGoogleAuthConfig();

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <OnboardingFlow isGoogleAuthEnabled={isConfigured} />
    </main>
  );
}
