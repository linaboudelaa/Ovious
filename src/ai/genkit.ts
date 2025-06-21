import {genkit} from 'genkit';
import type {Plugin} from 'genkit';

// This function contains all server-side initialization logic.
// The `require` calls are safely contained here and will not be
// evaluated or bundled for the client.
function createServerAi() {
  const {config} = require('dotenv');
  config();

  const {googleAI} = require('@genkit-ai/googleai');
  const plugins: (Plugin<any> | Promise<Plugin<any>>)[] = [googleAI()];

  // The @genkit-ai/next plugin should only be loaded in a Next.js server environment.
  if (process.env.NEXT_RUNTIME) {
    // We are being very explicit here to avoid issues with the bundler.
    const nextPluginModule = require('@genkit-ai/next');
    const nextPlugin = nextPluginModule.default;
    plugins.push(nextPlugin());
  }

  return genkit({
    plugins,
  });
}

// This function provides the simple client-side version of Genkit.
function createClientAi() {
  return genkit();
}

// By using a conditional check on `window`, we ensure that only the correct
// initialization function is ever called, preventing server-only code
// from being included in the client bundle.
export const ai =
  typeof window === 'undefined' ? createServerAi() : createClientAi();
