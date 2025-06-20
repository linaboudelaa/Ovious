import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export function DiagnosisCard() {
  return (
    <Card className="flex flex-col justify-between shadow-lg hover:shadow-xl transition-shadow">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Skin & Wound Analysis</CardTitle>
        <CardDescription>
          Get AI-powered insights on a skin issue by uploading a photo.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex items-center justify-center">
        <Image 
            src="https://placehold.co/300x200.png"
            data-ai-hint="magnifying glass skin"
            alt="Illustration of a magnifying glass over skin"
            width={300}
            height={200}
            className="rounded-lg object-cover"
        />
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href="/diagnosis">Start Analysis <ArrowRight className="ml-2" /></Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
