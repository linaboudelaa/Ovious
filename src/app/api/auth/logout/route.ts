import { deleteSession } from '@/lib/session';
import { NextResponse, type NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Delete the server-side session cookie.
  await deleteSession();

  // Redirect to the public application URL after logout.
  const appBaseUrl = "https://studio--feminahealth-ai.us-central1.hosted.app";
  return NextResponse.redirect(new URL('/', appBaseUrl));
}
