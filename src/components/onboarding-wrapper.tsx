import { getGoogleAuthConfig } from '@/services/google-client';
import { OnboardingFlow } from '@/components/onboarding-flow';

export async function OnboardingWrapper({ authError }: { authError?: string }) {
  const { isConfigured } = await getGoogleAuthConfig();
  return <OnboardingFlow isGoogleAuthEnabled={isConfigured} authError={authError} />;
}
