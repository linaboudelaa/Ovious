import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

// This file is server-side only. Next.js will not bundle it on the client
// thanks to the 'use server' directives in the files that import from here.
export const ai = genkit({
  plugins: [googleAI()],
});
