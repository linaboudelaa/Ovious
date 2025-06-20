import { AppLayout } from '@/components/app-layout';
import { ImageDiagnosisTool } from '@/components/image-diagnosis-tool';

export default function DiagnosisPage() {
  return (
    <AppLayout>
       <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-bold font-headline">Image-Based Diagnosis</h1>
        <p className="text-muted-foreground">
          Upload a photo of a skin issue to get AI-powered insights.
        </p>
      </div>
      <ImageDiagnosisTool />
    </AppLayout>
  );
}
