
"use client";

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { LogoIcon } from '@/components/logo-icon';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

// Mock Google SVG icon
const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px" {...props}>
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.658-3.317-11.28-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.012,35.846,44,30.138,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
    </svg>
);


function WelcomePageContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isTermsAccepted, setIsTermsAccepted] = useState(false);

    useEffect(() => {
        const authError = searchParams.get('error');
        if (authError) {
            setError(authError);
        }

        const hasCompletedOnboarding = localStorage.getItem('hasCompletedOnboarding');
        if (hasCompletedOnboarding) {
            router.replace('/dashboard');
        } else {
            setIsLoading(false);
        }
    }, [router, searchParams]);

    if (isLoading) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-background p-8">
                <div className="w-full max-w-md space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-10 w-24" />
                </div>
            </div>
        );
    }

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
            <Card className="w-full max-w-sm shadow-2xl">
                <CardHeader className="text-center">
                    <div className="mb-4 flex justify-center">
                        <LogoIcon className="h-24 w-24" />
                    </div>
                    <CardTitle className="font-headline text-2xl">Welcome to Ovious</CardTitle>
                    <CardDescription>Sign in to continue to your health dashboard.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {error && (
                        <Alert variant="destructive">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertTitle>Authentication Error</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}
                    <div className="flex items-start space-x-2 px-1 pt-2">
                        <Checkbox
                            id="terms"
                            checked={isTermsAccepted}
                            onCheckedChange={(checked) => setIsTermsAccepted(Boolean(checked))}
                            aria-label="Accept terms and conditions"
                        />
                        <div className="grid gap-1.5 leading-none">
                            <Label
                                htmlFor="terms"
                                className="text-sm font-normal text-muted-foreground"
                            >
                                I have read and agree to the{' '}
                                <Link href="/terms-of-service" className="underline hover:text-primary" target="_blank" rel="noopener noreferrer">
                                    Terms of Service
                                </Link>{' '}
                                and{' '}
                                <Link href="/privacy-policy" className="underline hover:text-primary" target="_blank" rel="noopener noreferrer">
                                    Privacy Policy
                                </Link>
                                .
                            </Label>
                        </div>
                    </div>
                    <Button
                      onClick={() => router.push('/api/auth/google')}
                      className="w-full"
                      variant="outline"
                      disabled={!isTermsAccepted}
                    >
                      <GoogleIcon className="mr-2" />
                      Sign in with Google
                    </Button>
                </CardContent>
            </Card>
        </main>
    );
}

// Wrapping the page in Suspense is required by Next.js when using useSearchParams().
export default function WelcomePage() {
    return (
        <Suspense fallback={
             <div className="flex h-screen w-full items-center justify-center bg-background p-8">
                <div className="w-full max-w-md space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-10 w-24" />
                </div>
            </div>
        }>
            <WelcomePageContent />
        </Suspense>
    );
}
