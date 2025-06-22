import { deleteSession } from '@/lib/session';
import { NextResponse, type NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Delete the server-side session cookie.
  await deleteSession();

  // Redirect the user to the homepage after logging out.
  const appBaseUrl = process.env.APP_HOSTING_URL || process.env.APP_BASE_URL || 'http://localhost:9002';
  return NextResponse.redirect(new URL('/', appBaseUrl));
}
