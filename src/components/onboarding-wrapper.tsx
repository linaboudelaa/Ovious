import { getGoogleAuthConfig } from '@/services/google-client';
import { OnboardingFlow } from '@/components/onboarding-flow';

export async function OnboardingWrapper() {
  const { isConfigured } = await getGoogleAuthConfig();
  return <OnboardingFlow isGoogleAuthEnabled={isConfigured} />;
}
