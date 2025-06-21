import {genkit} from 'genkit';
import type {Plugin} from 'genkit';

const plugins: (Plugin<any> | Promise<Plugin<any>>)[] = [];
let model: string | undefined = undefined;

// This function is defined to contain the require calls, to prevent bundlers
// from trying to analyze them at the top level of the module, which can
// cause errors on the client.
function configureServerSidePlugins() {
  const {googleAI} = require('@genkit-ai/googleai');
  plugins.push(googleAI());
  model = 'googleai/gemini-1.5-flash-latest';

  // The 'next' plugin is only for the Next.js server environment.
  // We check for a Next.js-specific environment variable to decide whether to load it.
  if (process.env.NEXT_RUNTIME) {
    // When using require() in a Next.js environment for an ES module, the actual
    // exports are often nested under the 'default' property.
    const nextPlugin = require('@genkit-ai/next').default;
    plugins.push(nextPlugin());
  }
}

// This file is imported on both server and client, so we use this check
// to ensure server-specific code only runs on the server.
if (typeof window === 'undefined') {
  configureServerSidePlugins();
}

export const ai = genkit({
  plugins,
  model,
});
