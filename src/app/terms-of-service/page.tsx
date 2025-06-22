import { Header } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// This forces the page to be rendered dynamically on the server at request time.
export const dynamic = 'force-dynamic';

export default function TermsOfServicePage() {
  return (
    <>
      <Header />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-3xl font-bold font-headline">Terms of Service</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <p className="text-sm text-muted-foreground">This is a template. You should replace this with your own Terms of Service.</p>
                 <div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">1. Agreement to Terms</h3>
                    <p className="text-muted-foreground">By using our application, FeminaHealth AI, you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use the application.</p>
                </div>
                 <div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">2. Medical Disclaimer</h3>
                    <p className="text-muted-foreground">FeminaHealth AI does not provide medical advice. The information and insights provided are for informational purposes only and are not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of a qualified health provider.</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">3. User Accounts</h3>
                    <p className="text-muted-foreground">You are responsible for safeguarding your account. We reserve the right to suspend or terminate your account at any time for any violation of these Terms.</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">4. Contact Us</h3>
                    <p className="text-muted-foreground">If you have any questions about these Terms, please contact us at [Your Contact Email].</p>
                </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
