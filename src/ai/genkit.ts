import {genkit} from 'genkit';
import type {Plugin} from 'genkit';

// This function contains all server-side initialization logic.
// The `require` calls are safely contained here and will not be
// evaluated or bundled for the client.
function createServerAi() {
  const {googleAI} = require('@genkit-ai/googleai');
  const plugins: (Plugin<any> | Promise<Plugin<any>>)[] = [googleAI()];
  const model = 'googleai/gemini-1.5-flash-latest';

  if (process.env.NEXT_RUNTIME) {
    const nextPlugin = require('@genkit-ai/next').default;
    plugins.push(nextPlugin());
  }

  return genkit({
    plugins,
    model,
  });
}

// This function provides the simple client-side version of Genkit.
function createClientAi() {
  return genkit();
}

// By using a ternary operator based on the environment, we ensure that
// only the correct initialization function is ever called.
export const ai =
  typeof window === 'undefined' ? createServerAi() : createClientAi();
