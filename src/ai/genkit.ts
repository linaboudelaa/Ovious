import {genkit} from 'genkit';
import type {Plugin} from 'genkit';

const plugins: (Plugin<any> | Promise<Plugin<any>>)[] = [];
let model: string | undefined = undefined;

// This function is defined to contain the require calls, to prevent bundlers
// from trying to analyze them at the top level of the module, which can
// cause errors on the client.
function configureServerSidePlugins() {
  const {googleAI} = require('@genkit-ai/googleai');
  const nextPluginModule = require('@genkit-ai/next');
  // Handle different module export conventions to robustly get the plugin function.
  const next = nextPluginModule.next || nextPluginModule.default || nextPluginModule;

  plugins.push(googleAI(), next());
  model = 'googleai/gemini-1.5-flash-latest';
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
