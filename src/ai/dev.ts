import { config } from 'dotenv';
config();

import '@/ai/flows/image-diagnosis.ts';
import '@/ai/flows/personalized-health-tips.ts';
import '@/ai/flows/get-weather-insights.ts';
import '@/ai/tools/calendar-tool.ts';
import '@/ai/tools/weather-tool.ts';
