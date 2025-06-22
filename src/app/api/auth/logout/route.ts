import { deleteSession } from '@/lib/session';
import { NextResponse, type NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Delete the server-side session cookie.
  await deleteSession();

  // Forcibly use the correct base URL for Firebase Studio to prevent redirect errors.
  const appBaseUrl = "https://studio.firebase.google.com/studio-815229777";
  return NextResponse.redirect(new URL('/', appBaseUrl));
}
