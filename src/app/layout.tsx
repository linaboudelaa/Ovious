
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import './globals.css';
import { Footer } from '@/components/footer';

export const metadata: Metadata = {
  title: 'Ovious',
  description: 'A health app for symptom management and insights.',
};

// The Toaster component is dynamically imported to be loaded on the client side,
// which can help prevent bundling issues like ChunkLoadError.
const Toaster = dynamic(
  () => import('@/components/ui/toaster').then((mod) => mod.Toaster),
  {
    ssr: false,
  }
);


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-background flex flex-col min-h-screen">
        <div className="flex-grow">{children}</div>
        <Toaster />
        <Footer />
      </body>
    </html>
  );
}
