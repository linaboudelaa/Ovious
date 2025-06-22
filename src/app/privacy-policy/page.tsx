import { Header } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// This forces the page to be rendered dynamically on the server at request time.
export const dynamic = 'force-dynamic';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-3xl font-bold font-headline">Privacy Policy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <p className="text-sm text-muted-foreground">This is a template. You should replace this with your own Privacy Policy.</p>
                <div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">1. Introduction</h3>
                    <p className="text-muted-foreground">Welcome to FeminaHealth AI. We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our application.</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">2. Information We Collect</h3>
                    <p className="text-muted-foreground">We collect information you provide directly to us, such as when you create an account, log symptoms, or connect your Google Calendar. This may include personal details, health information, and calendar events. Our use and transfer of information received from Google APIs adhere to the Google API Services User Data Policy, including the Limited Use requirements.</p>
                </div>
                 <div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">3. How We Use Your Information</h3>
                    <p className="text-muted-foreground">Your information is used to provide, maintain, and improve our services, including personalizing your experience with health insights and recommendations. We do not share your personal data with third parties except as required by law or to provide our services.</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">4. Contact Us</h3>
                    <p className="text-muted-foreground">If you have questions or comments about this Privacy Policy, please contact us at [Your Contact Email].</p>
                </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
