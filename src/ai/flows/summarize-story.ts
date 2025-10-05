'use server';

/**
 * @fileOverview A story summarization AI agent.
 *
 * - summarizeStory - A function that handles the story summarization process.
 * - SummarizeStoryInput - The input type for the summarizeStory function.
 * - SummarizeStoryOutput - The return type for the summarizeStory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeStoryInputSchema = z.object({
  storyText: z.string().describe('The text content of the story to be summarized.'),
});
export type SummarizeStoryInput = z.infer<typeof SummarizeStoryInputSchema>;

const SummarizeStoryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the story.'),
});
export type SummarizeStoryOutput = z.infer<typeof SummarizeStoryOutputSchema>;

export async function summarizeStory(input: SummarizeStoryInput): Promise<SummarizeStoryOutput> {
  return summarizeStoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeStoryPrompt',
  input: {schema: SummarizeStoryInputSchema},
  output: {schema: SummarizeStoryOutputSchema},
  prompt: `You are an expert summarizer for children's stories.  Please provide a concise summary of the following story:\n\n{{{storyText}}}`,
});

const summarizeStoryFlow = ai.defineFlow(
  {
    name: 'summarizeStoryFlow',
    inputSchema: SummarizeStoryInputSchema,
    outputSchema: SummarizeStoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
