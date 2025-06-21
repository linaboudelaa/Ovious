import {genkit} from 'genkit';
import type {Plugin} from 'genkit';

let ai: any;

// This check ensures server-side code doesn't run on the client.
if (typeof window === 'undefined') {
  // This is the server-side initialization.
  const {googleAI} = require('@genkit-ai/googleai');
  
  ai = genkit({
    plugins: [googleAI()],
  });
} else {
  // This is the client-side initialization.
  // It's a simple instance with no plugins.
  ai = genkit();
}

export {ai};
