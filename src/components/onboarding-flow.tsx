"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CircleUserRound, HeartPulse, CalendarCheck, ShieldCheck, Check, AlertTriangle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const conditions = [
  { id: 'pcos', label: 'PCOS' },
  { id: 'endometriosis', label: 'Endometriosis' },
  { id: 'fibroids', label: 'Fibroids' },
  { id: 'other', label: 'Other' },
  { id: 'none', label: 'None / Prefer not to say' },
];

const totalSteps = 4;

export function OnboardingFlow({ isGoogleAuthEnabled, authError }: { isGoogleAuthEnabled: boolean, authError?: string }) {
  const [step, setStep] = useState(authError ? 3 : 1);
  const router = useRouter();

  const nextStep = () => setStep((prev) => (prev < totalSteps ? prev + 1 : prev));
  const prevStep = () => setStep((prev) => (prev > 1 ? prev - 1 : prev));

  const handleFinish = () => {
    // If the user is on the last step and hasn't connected calendar yet,
    // they can just finish. Otherwise, the API callback handles the redirect.
    router.push('/dashboard');
  };

  const progress = (step / totalSteps) * 100;

  return (
    <Card className="w-full max-w-lg shadow-2xl">
      <CardHeader>
        <div className="mb-4 flex justify-center">
            <HeartPulse className="h-12 w-12 text-primary" />
        </div>
        <CardTitle className="text-center font-headline text-2xl">Welcome to Ovious</CardTitle>
        <CardDescription className="text-center">Let's personalize your experience.</CardDescription>
        <Progress value={progress} className="mt-4 w-full" />
      </CardHeader>
      <CardContent>
        {step === 1 && <Step1 />}
        {step === 2 && <Step2 />}
        {step === 3 && <Step3 isGoogleAuthEnabled={isGoogleAuthEnabled} authError={authError} />}
        {step === 4 && <Step4 />}
      </CardContent>
      <CardFooter className="flex justify-between">
        {step > 1 ? (
          <Button variant="ghost" onClick={prevStep}>
            Back
          </Button>
        ) : <div />}
        {step < totalSteps ? (
          <Button onClick={nextStep}>Next</Button>
        ) : (
          <Button onClick={handleFinish}>Get Started</Button>
        )}
      </CardFooter>
    </Card>
  );
}

const Step1 = () => (
  <div className="space-y-4">
    <div className="flex items-center gap-3">
        <CircleUserRound className="h-6 w-6 text-primary"/>
        <h3 className="text-lg font-semibold">Tell us about you</h3>
    </div>
    <p className="text-sm text-muted-foreground">Select any conditions you're managing. This helps us tailor insights for you.</p>
    <div className="space-y-2">
      {conditions.map((condition) => (
        <div key={condition.id} className="flex items-center space-x-2">
          <Checkbox id={condition.id} />
          <Label htmlFor={condition.id} className="font-normal">{condition.label}</Label>
        </div>
      ))}
    </div>
  </div>
);

const Step2 = () => (
  <div className="space-y-4">
    <div className="flex items-center gap-3">
        <HeartPulse className="h-6 w-6 text-primary"/>
        <h3 className="text-lg font-semibold">Cycle Information (Optional)</h3>
    </div>
    <p className="text-sm text-muted-foreground">If you track your cycle, let us know where you're at. You can skip this step.</p>
    <div className="space-y-2">
        <Label htmlFor="cycle-stage">Current cycle stage</Label>
        <Input id="cycle-stage" placeholder="e.g., Follicular, Luteal, Day 15" />
    </div>
  </div>
);

const Step3 = ({ isGoogleAuthEnabled, authError }: { isGoogleAuthEnabled: boolean; authError?: string }) => {
    return (
    <div className="space-y-4">
        <div className="flex items-center gap-3">
            <CalendarCheck className="h-6 w-6 text-primary"/>
            <h3 className="text-lg font-semibold">Connect Your Calendar</h3>
        </div>
        <p className="text-sm text-muted-foreground">Connect your Google Calendar to get personalized health insights based on your schedule and to see your daily events on the dashboard.</p>
        
        {authError && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Authentication Failed</AlertTitle>
            <AlertDescription>
              {authError}
            </AlertDescription>
          </Alert>
        )}

        {isGoogleAuthEnabled ? (
            <>
                <div className="flex items-center justify-center rounded-lg border-2 border-dashed p-8">
                     <Button asChild>
                        <Link href="/api/auth/google">Connect Google Calendar</Link>
                     </Button>
                </div>
                <p className="text-xs text-center text-muted-foreground">We only request read-only access to your calendar.</p>
                <Alert className="mt-4">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Getting a 403 error?</AlertTitle>
                  <AlertDescription>
                    <p className="mb-2">If Google shows an "access_denied" or "app is blocked" error, check these two things in your Google Cloud Project:</p>
                    <ol className="list-decimal list-inside space-y-1 text-xs">
                      <li><strong>App is in "Testing" Mode:</strong> Go to the <a href="https://console.cloud.google.com/apis/credentials/consent" target="_blank" rel="noopener noreferrer" className="underline font-semibold">OAuth consent screen</a>. If its status is "Testing", you MUST add your Google account email to the "Test users" list.</li>
                      <li><strong>API Not Enabled:</strong> Go to the <a href="https://console.cloud.google.com/apis/library/calendar-json.googleapis.com" target="_blank" rel="noopener noreferrer" className="underline font-semibold">Google Calendar API page</a> and make sure it is enabled.</li>
                    </ol>
                  </AlertDescription>
                </Alert>
            </>
        ) : (
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-center">
                <AlertTriangle className="mx-auto h-8 w-8 text-destructive mb-2" />
                <h4 className="font-semibold text-destructive">Configuration Needed</h4>
                <p className="text-sm text-destructive/90">
                    The developer needs to add Google API credentials to the project's .env file to enable this feature.
                </p>
            </div>
        )}
    </div>
    )
};

const Step4 = () => (
    <div className="space-y-4">
        <div className="flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-primary"/>
            <h3 className="text-lg font-semibold">Consent and Privacy</h3>
        </div>
        <p className="text-sm text-muted-foreground">Your health data is sensitive and we take its protection seriously. Please review and consent to our data usage policy.</p>
        <div className="space-y-2 rounded-md border p-4 text-sm bg-secondary/50">
            <div className="flex items-start space-x-2">
                <Check className="h-4 w-4 mt-1 text-green-500 shrink-0"/>
                <p>Data is stored securely and anonymized for analysis.</p>
            </div>
             <div className="flex items-start space-x-2">
                <Check className="h-4 w-4 mt-1 text-green-500 shrink-0"/>
                <p>We use your data solely to provide personalized health insights and improve our services.</p>
            </div>
             <div className="flex items-start space-x-2">
                <Check className="h-4 w-4 mt-1 text-green-500 shrink-0"/>
                <p>You can delete your data at any time.</p>
            </div>
        </div>
        <div className="flex items-center space-x-2">
            <Checkbox id="terms" required />
            <Label htmlFor="terms" className="text-sm font-normal">I have read and agree to the terms and consent to the use of my health information.</Label>
        </div>
    </div>
);
