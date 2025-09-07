'use server';

/**
 * @fileOverview This file defines a Genkit flow for auto-suggesting services as the user types in the search bar.
 *
 * - aiServiceAutoSuggest - A function that takes a search query and returns a list of suggested services.
 * - AIServiceAutoSuggestInput - The input type for the aiServiceAutoSuggest function.
 * - AIServiceAutoSuggestOutput - The return type for the aiServiceAutoSuggest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIServiceAutoSuggestInputSchema = z.object({
  query: z.string().describe('The user input query string.'),
});
export type AIServiceAutoSuggestInput = z.infer<typeof AIServiceAutoSuggestInputSchema>;

const AIServiceAutoSuggestOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of suggested services based on the query.'),
});
export type AIServiceAutoSuggestOutput = z.infer<typeof AIServiceAutoSuggestOutputSchema>;

export async function aiServiceAutoSuggest(input: AIServiceAutoSuggestInput): Promise<AIServiceAutoSuggestOutput> {
  return aiServiceAutoSuggestFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiServiceAutoSuggestPrompt',
  input: {schema: AIServiceAutoSuggestInputSchema},
  output: {schema: AIServiceAutoSuggestOutputSchema},
  prompt: `You are a service auto-suggestion AI.

  Given the user's current query, suggest up to 5 services that the user might be looking for.

  Query: {{{query}}}

  Format your response as a JSON array of strings.
  `,
});

const aiServiceAutoSuggestFlow = ai.defineFlow(
  {
    name: 'aiServiceAutoSuggestFlow',
    inputSchema: AIServiceAutoSuggestInputSchema,
    outputSchema: AIServiceAutoSuggestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
