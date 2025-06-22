
"use client";

import { useState, type ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import { CircleUserRound, ShieldCheck, Check } from 'lucide-react';
import { LogoIcon } from '@/components/logo-icon';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';

const conditions = [
  { id: 'pcos', label: 'PCOS' },
  { id: 'endometriosis', label: 'Endometriosis' },
  { id: 'fibroids', label: 'Fibroids' },
  { id: 'other', label: 'Other' },
  { id: 'none', label: 'None / Prefer not to say' },
];

const totalSteps = 3;

export function OnboardingFlow() {
  const [step, setStep] = useState(1);
  const [isConsentChecked, setIsConsentChecked] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    conditions: [] as string[],
    cycleStage: '',
  });

  const handleConditionChange = (checked: boolean, conditionId: string) => {
    setFormData(prev => {
        const newConditions = checked
            ? [...prev.conditions, conditionId]
            : prev.conditions.filter(c => c !== conditionId);
        return { ...prev, conditions: newConditions };
    });
  };

  const handleCycleStageChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, cycleStage: e.target.value }));
  };

  const nextStep = () => setStep((prev) => (prev < totalSteps ? prev + 1 : prev));
  const prevStep = () => setStep((prev) => (prev > 1 ? prev - 1 : prev));

  const handleFinish = () => {
    // Save the collected data to localStorage.
    localStorage.setItem('onboardingData', JSON.stringify(formData));
    // Set the flag indicating onboarding is done.
    localStorage.setItem('hasCompletedOnboarding', 'true');
    // Clean up the temporary auth flag from the session.
    sessionStorage.removeItem('authFlowCompleted');
    router.push('/dashboard');
  };

  const progress = (step / totalSteps) * 100;

  return (
    <Card className="w-full max-w-lg shadow-2xl">
      <CardHeader>
        <div className="mb-4 flex justify-center">
            <LogoIcon className="h-24 w-24" />
        </div>
        <CardTitle className="text-center font-headline text-2xl">Welcome to FeminaHealth AI</CardTitle>
        <CardDescription className="text-center">Let's personalize your experience.</CardDescription>
        <Progress value={progress} className="mt-4 w-full" />
      </CardHeader>
      <CardContent>
        {step === 1 && <Step1 selectedConditions={formData.conditions} onConditionChange={handleConditionChange} />}
        {step === 2 && <Step2 cycleStage={formData.cycleStage} onCycleStageChange={handleCycleStageChange} />}
        {step === 3 && <Step3 isChecked={isConsentChecked} onCheckedChange={setIsConsentChecked} />}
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
          <Button onClick={handleFinish} disabled={!isConsentChecked}>Get Started</Button>
        )}
      </CardFooter>
    </Card>
  );
}

const Step1 = ({ selectedConditions, onConditionChange }: { selectedConditions: string[], onConditionChange: (checked: boolean, id: string) => void }) => (
  <div className="space-y-4">
    <div className="flex items-center gap-3">
        <CircleUserRound className="h-6 w-6 text-primary"/>
        <h3 className="text-lg font-semibold">Tell us about you</h3>
    </div>
    <p className="text-sm text-muted-foreground">Select any conditions you're managing. This helps us tailor insights for you.</p>
    <div className="space-y-2">
      {conditions.map((condition) => (
        <div key={condition.id} className="flex items-center space-x-2">
          <Checkbox 
            id={condition.id} 
            checked={selectedConditions.includes(condition.id)}
            onCheckedChange={(checked) => onConditionChange(Boolean(checked), condition.id)}
          />
          <Label htmlFor={condition.id} className="font-normal">{condition.label}</Label>
        </div>
      ))}
    </div>
  </div>
);

const Step2 = ({ cycleStage, onCycleStageChange }: { cycleStage: string, onCycleStageChange: (e: ChangeEvent<HTMLInputElement>) => void }) => (
  <div className="space-y-4">
    <div className="flex items-center gap-3">
        <LogoIcon className="h-8 w-8"/>
        <h3 className="text-lg font-semibold">Cycle Information (Optional)</h3>
    </div>
    <p className="text-sm text-muted-foreground">If you track your cycle, let us know where you're at. You can skip this step.</p>
    <div className="space-y-2">
        <Label htmlFor="cycle-stage">Current cycle stage</Label>
        <Input id="cycle-stage" placeholder="e.g., Follicular, Luteal, Day 15" value={cycleStage} onChange={onCycleStageChange} />
    </div>
  </div>
);

const Step3 = ({ isChecked, onCheckedChange }: { isChecked: boolean, onCheckedChange: (checked: boolean) => void }) => (
    <div className="space-y-4">
        <div className="flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-primary"/>
            <h3 className="text-lg font-semibold">Consent and Privacy</h3>
        </div>
        <p className="text-sm text-muted-foreground">Your health data is sensitive and we take its protection seriously. Please review and consent to our data usage policy.</p>
        <div className="space-y-2 rounded-md border p-4 text-sm bg-secondary/50">
            <div className="flex items-start space-x-2">
                <Check className="h-4 w-4 mt-1 text-green-500 shrink-0"/>
                <p>Data is stored securely on your device and anonymized for analysis.</p>
            </div>
             <div className="flex items-start space-x-2">
                <Check className="h-4 w-4 mt-1 text-green-500 shrink-0"/>
                <p>We use your data solely to provide personalized health insights and improve our services.</p>
            </div>
             <div className="flex items-start space-x-2">
                <Check className="h-4 w-4 mt-1 text-green-500 shrink-0"/>
                <p>You can delete your data at any time by clearing your browser's site data.</p>
            </div>
        </div>
        <div className="flex items-center space-x-2">
            <Checkbox 
              id="terms" 
              required 
              checked={isChecked}
              onCheckedChange={(checked) => onCheckedChange(Boolean(checked))}
            />
            <Label htmlFor="terms" className="text-sm font-normal">I have read and agree to the terms and consent to the use of my health information.</Label>
        </div>
    </div>
);
