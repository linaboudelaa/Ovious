import 'server-only';
import {genkit, GenkitPlugin} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

const plugins: (GenkitPlugin | Promise<GenkitPlugin>)[] = [googleAI()];

// The @genkit-ai/next plugin should only be loaded in a Next.js environment.
if (process.env.NEXT_RUNTIME) {
  // Dynamically import to avoid issues in other environments.
  const next = require('@genkit-ai/next').default;
  plugins.push(next());
}

export const ai = genkit({
  plugins: plugins,
  model: 'googleai/gemini-2.0-flash',
});
