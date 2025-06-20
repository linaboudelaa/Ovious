"use client";

import { useState } from 'react';
import Image from 'next/image';
import { AlertTriangle, Info, Loader2, UploadCloud, TestTube2, Sparkles, Stethoscope, Lightbulb } from 'lucide-react';
import { imageDiagnosis, ImageDiagnosisOutput } from '@/ai/flows/image-diagnosis';
import { fileToDataUri } from '@/lib/helpers';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { Label } from '@/components/ui/label';

export function ImageDiagnosisTool() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<ImageDiagnosisOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
      setError(null);
    }
  };

  const handleDiagnose = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const dataUri = await fileToDataUri(file);
      const diagnosisResult = await imageDiagnosis({ photoDataUri: dataUri });
      setResult(diagnosisResult);
    } catch (err) {
      setError("An error occurred during diagnosis. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <UploadCloud className="text-primary"/> 1. Upload Image
            </CardTitle>
            <CardDescription>
              Choose a clear, well-lit photo of the affected area.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center w-full">
              <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-secondary/50 hover:bg-secondary/80">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG, or WEBP</p>
                </div>
                <input id="dropzone-file" type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} />
              </label>
            </div>
            {preview && (
              <div className="mt-4">
                <p className="text-sm font-medium mb-2">Image Preview:</p>
                <Image src={preview} alt="Image preview" width={200} height={200} className="rounded-lg w-full h-auto object-contain max-h-64" />
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleDiagnose} disabled={!file || loading} className="w-full">
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <TestTube2 className="mr-2" />}
              {loading ? 'Analyzing...' : 'Run AI Analysis'}
            </Button>
          </CardFooter>
        </Card>
        
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Disclaimer</AlertTitle>
          <AlertDescription>
            This is not a medical diagnostic service. AI insights are for informational purposes and should not replace professional medical consultation.
          </AlertDescription>
        </Alert>
      </div>

      <div className="space-y-6">
        <Card className="shadow-lg min-h-[300px]">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Sparkles className="text-primary"/> 2. AI Analysis Results</CardTitle>
            <CardDescription>Results will appear here after analysis.</CardDescription>
          </CardHeader>
          <CardContent>
            {loading && <LoadingState />}
            {error && <Alert variant="destructive"><AlertTriangle className="h-4 w-4" /><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}
            {result && <ResultsDisplay result={result} />}
            {!loading && !result && !error && (
                <div className="text-center text-muted-foreground py-10">
                    <p>Your analysis will be shown here.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

const LoadingState = () => (
    <div className="space-y-4 pt-4">
        <Skeleton className="h-8 w-1/2" />
        <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
        </div>
         <div className="space-y-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
        </div>
    </div>
)

const ResultsDisplay = ({ result }: { result: ImageDiagnosisOutput }) => (
    <div className="space-y-6">
        <div>
            <h3 className="font-semibold text-lg flex items-center gap-2"><Stethoscope className="text-primary"/> Potential Condition</h3>
            <p className="text-2xl font-bold font-headline text-primary">{result.condition}</p>
            <div className="flex items-center gap-2 mt-1">
                <Label>Confidence:</Label>
                <Progress value={result.confidence * 100} className="w-40" />
                <span>{Math.round(result.confidence * 100)}%</span>
            </div>
        </div>
         <div>
            <h3 className="font-semibold text-lg flex items-center gap-2"><Lightbulb className="text-primary"/> First-Aid Advice</h3>
            <p className="text-sm text-muted-foreground">{result.firstAidAdvice}</p>
        </div>
         <div>
            <h3 className="font-semibold text-lg flex items-center gap-2"><Info className="text-primary"/> When to See a Doctor</h3>
            <p className="text-sm text-muted-foreground">{result.whenToSeeDoctor}</p>
        </div>
    </div>
)
