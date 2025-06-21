import {genkit} from 'genkit';
import type {Plugin} from 'genkit';

let ai: any;

// This check ensures server-side code doesn't run on the client.
if (typeof window === 'undefined') {
  // This is the server-side initialization.
  // All requires are safely contained in this block.
  const {config} = require('dotenv');
  config();

  const {googleAI} = require('@genkit-ai/googleai');
  const plugins: (Plugin<any> | Promise<Plugin<any>>)[] = [googleAI()];

  // The @genkit-ai/next plugin should only be loaded in a Next.js server environment.
  if (process.env.NEXT_RUNTIME) {
    // This dynamic require prevents the bundler from statically analyzing
    // and including this server-only module in the client build.
    const pluginName = '@genkit-ai/next';
    const nextPluginModule = require(pluginName);
    // The error "is not a function" suggests .next may be the plugin object itself.
    plugins.push(nextPluginModule.next);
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
