'use server';

/**
 * @fileOverview Implements the predict next chapter flow, allowing students to predict the next chapter of a story and receive feedback.
 *
 * - predictNextChapter - A function that handles the prediction and feedback process.
 * - PredictNextChapterInput - The input type for the predictNextChapter function.
 * - PredictNextChapterOutput - The return type for the predictNextChapter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictNextChapterInputSchema = z.object({
  storySoFar: z.string().describe('The story content up to the current chapter.'),
  studentPrediction: z.string().describe('The student’s prediction of what will happen in the next chapter.'),
});
export type PredictNextChapterInput = z.infer<typeof PredictNextChapterInputSchema>;

const PredictNextChapterOutputSchema = z.object({
  feedback: z.string().describe('Feedback on the student’s prediction, including its plausibility and suggestions for improvement.'),
});
export type PredictNextChapterOutput = z.infer<typeof PredictNextChapterOutputSchema>;

export async function predictNextChapter(input: PredictNextChapterInput): Promise<PredictNextChapterOutput> {
  return predictNextChapterFlow(input);
}

const predictNextChapterPrompt = ai.definePrompt({
  name: 'predictNextChapterPrompt',
  input: {schema: PredictNextChapterInputSchema},
  output: {schema: PredictNextChapterOutputSchema},
  prompt: `You are a helpful teacher providing feedback to students on their predictions for the next chapter of a story.

  Provide constructive feedback on the student's prediction, considering its plausibility based on the story so far.
  Offer specific suggestions to improve their inferential thinking skills and make more accurate predictions. Be encouraging and positive.

  Story So Far: {{{storySoFar}}}
  Student Prediction: {{{studentPrediction}}}
  `,
});

const predictNextChapterFlow = ai.defineFlow(
  {
    name: 'predictNextChapterFlow',
    inputSchema: PredictNextChapterInputSchema,
    outputSchema: PredictNextChapterOutputSchema,
  },
  async input => {
    const {output} = await predictNextChapterPrompt(input);
    return output!;
  }
);
