'use server';

import { predictNextChapter } from '@/ai/flows/predict-next-chapter';
import { summarizeStory } from '@/ai/flows/summarize-story';
import type { PredictNextChapterInput, PredictNextChapterOutput } from '@/ai/flows/predict-next-chapter';
import type { SummarizeStoryInput, SummarizeStoryOutput } from '@/ai/flows/summarize-story';

export async function predictNextChapterAction(
  input: PredictNextChapterInput
): Promise<PredictNextChapterOutput> {
  // Here you could add validation, authentication, or logging
  try {
    const output = await predictNextChapter(input);
    return output;
  } catch (error) {
    console.error('Error in predictNextChapterAction:', error);
    // You can re-throw the error or return a custom error object
    throw new Error('Failed to get prediction feedback from AI.');
  }
}

export async function summarizeStoryAction(
    input: SummarizeStoryInput
): Promise<SummarizeStoryOutput> {
    try {
        const output = await summarizeStory(input);
        return output;
    } catch (error) {
        console.error('Error in summarizeStoryAction:', error);
        throw new Error('Failed to get summary from AI.');
    }
}
