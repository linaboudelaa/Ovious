import {genkit} from 'genkit';
import type {Plugin} from 'genkit';

const plugins: (Plugin<any> | Promise<Plugin<any>>)[] = [];
let model: string | undefined = undefined;

// This file is imported on both server and client due to the current build
// configuration. We only initialize server-side plugins on the server to
// prevent browser-side errors.
if (typeof window === 'undefined') {
  const {googleAI} = require('@genkit-ai/googleai');
  const nextPlugin = require('@genkit-ai/next');
  const next = nextPlugin.default || nextPlugin;

  plugins.push(googleAI(), next());
  model = 'googleai/gemini-1.5-flash-latest';
}

export const ai = genkit({
  plugins,
  model,
});
