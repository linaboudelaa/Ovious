import 'server-only';
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

// Use `require` for the Next.js plugin to ensure correct module loading.
const next = require('@genkit-ai/next').default;

export const ai = genkit({
  plugins: [googleAI(), next()],
  model: 'googleai/gemini-2.0-flash',
});
