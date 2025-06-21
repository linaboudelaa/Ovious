import {genkit} from 'genkit';
import type {Plugin} from 'genkit';

let ai;

// This file is imported on both server and client. We need to initialize
// Genkit differently for each environment to prevent server-only code
// from being included in the client bundle.
if (typeof window === 'undefined') {
  // SERVER-SIDE INITIALIZATION
  // On the server, we can load all the necessary plugins.
  const {googleAI} = require('@genkit-ai/googleai');
  const plugins: (Plugin<any> | Promise<Plugin<any>>)[] = [googleAI()];
  const model = 'googleai/gemini-1.5-flash-latest';

  // The 'next' plugin is only for the Next.js server environment.
  // We check for a Next.js-specific environment variable to decide whether to load it.
  if (process.env.NEXT_RUNTIME) {
    // When using require() in a Next.js environment for an ES module,
    // the actual exports are often nested under the 'default' property.
    const nextPlugin = require('@genkit-ai/next').default;
    plugins.push(nextPlugin());
  }

  ai = genkit({
    plugins,
    model,
  });
} else {
  // CLIENT-SIDE INITIALIZATION
  // On the client, we initialize with no plugins. The client will make
  // API calls to the server-side flows, which are handled by the 'next' plugin.
  ai = genkit();
}

export {ai};
