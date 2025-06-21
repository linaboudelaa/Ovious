import {genkit} from 'genkit';
import type {Plugin} from 'genkit';

let ai: any;

if (typeof window === 'undefined') {
  // This is the server-side initialization.
  // All requires are safely contained in this block.
  const {config} = require('dotenv');
  config();

  const {googleAI} = require('@genkit-ai/googleai');
  const plugins: (Plugin<any> | Promise<Plugin<any>>)[] = [googleAI()];

  // The @genkit-ai/next plugin should only be loaded in a Next.js server environment.
  if (process.env.NEXT_RUNTIME) {
    const nextPlugin = require('@genkit-ai/next').default;
    plugins.push(nextPlugin());
  }

  ai = genkit({
    plugins,
  });
} else {
  // This is the client-side initialization.
  // It's a simple instance with no plugins.
  ai = genkit();
}

export {ai};
