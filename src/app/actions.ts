'use server';

import { predictNextChapter } from '@/ai/flows/predict-next-chapter';
import { summarizeStory } from '@/ai/flows/summarize-story';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { defineWord } from '@/ai/flows/define-word';
import type { PredictNextChapterInput, PredictNextChapterOutput } from '@/ai/flows/predict-next-chapter';
import type { SummarizeStoryInput, SummarizeStoryOutput } from '@/ai/flows/summarize-story';
import type { TextToSpeechInput, TextToSpeechOutput } from '@/ai/flows/text-to-speech';
import type { DefineWordInput, DefineWordOutput } from '@/ai/flows/define-word';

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

export async function textToSpeechAction(
  input: TextToSpeechInput
): Promise<TextToSpeechOutput> {
  try {
    const output = await textToSpeech(input);
    return output;
  } catch (error) {
    console.error('Error in textToSpeechAction:', error);
    throw new Error('Failed to generate audio from AI.');
  }
}

export async function defineWordAction(
  input: DefineWordInput
): Promise<DefineWordOutput> {
  try {
    const output = await defineWord(input);
    return output;
  } catch (error) {
    console.error('Error in defineWordAction:', error);
    throw new Error('Failed to get definition from AI.');
  }
}
