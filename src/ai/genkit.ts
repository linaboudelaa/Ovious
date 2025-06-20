import 'server-only';
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

// Use `require` for the Next.js plugin to ensure correct module loading.
// This handles cases where the module is wrapped in a `default` export or not.
const nextPlugin = require('@genkit-ai/next');
const next = nextPlugin.default || nextPlugin;

export const ai = genkit({
  plugins: [googleAI(), next()],
  model: 'googleai/gemini-2.0-flash',
});
