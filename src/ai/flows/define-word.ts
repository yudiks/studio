'use server';

/**
 * @fileOverview An AI agent for defining words.
 *
 * - defineWord - A function that provides a definition and synonyms for a word.
 * - DefineWordInput - The input type for the defineWord function.
 * - DefineWordOutput - The return type for the defineWord function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DefineWordInputSchema = z.object({
  word: z.string().describe('The word to be defined.'),
});
export type DefineWordInput = z.infer<typeof DefineWordInputSchema>;

const DefineWordOutputSchema = z.object({
  definition: z.string().describe('A simple definition of the word suitable for a 3rd-grade student.'),
  synonyms: z.array(z.string()).describe('A list of 2-3 common synonyms for the word.'),
});
export type DefineWordOutput = z.infer<typeof DefineWordOutputSchema>;

export async function defineWord(input: DefineWordInput): Promise<DefineWordOutput> {
  return defineWordFlow(input);
}

const prompt = ai.definePrompt({
  name: 'defineWordPrompt',
  input: {schema: DefineWordInputSchema},
  output: {schema: DefineWordOutputSchema},
  prompt: `You are a helpful dictionary assistant for young students.
  
  Define the word '{{{word}}}'.

  Provide a very simple, one-sentence definition suitable for a child in 3rd grade.
  Also, provide a list of 2-3 common synonyms.
  `,
});

const defineWordFlow = ai.defineFlow(
  {
    name: 'defineWordFlow',
    inputSchema: DefineWordInputSchema,
    outputSchema: DefineWordOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
