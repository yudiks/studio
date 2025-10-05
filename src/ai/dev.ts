import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-story.ts';
import '@/ai/flows/predict-next-chapter.ts';
import '@/ai/flows/text-to-speech.ts';
import '@/ai/flows/define-word.ts';
