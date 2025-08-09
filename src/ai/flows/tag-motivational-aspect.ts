'use server';

/**
 * @fileOverview An AI agent for tagging motivational aspects of quotes.
 *
 * - tagMotivationalAspect - A function that handles the motivational aspect tagging process.
 * - TagMotivationalAspectInput - The input type for the tagMotivationalAspect function.
 * - TagMotivationalAspectOutput - The return type for the tagMotivationalAspect function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TagMotivationalAspectInputSchema = z.object({
  quote: z.string().describe('The motivational quote to analyze.'),
});
export type TagMotivationalAspectInput = z.infer<typeof TagMotivationalAspectInputSchema>;

const TagMotivationalAspectOutputSchema = z.object({
  aspect: z.string().describe('The motivational aspect of the quote (e.g., perseverance, self-confidence, discipline).'),
  reasoning: z.string().describe('The reasoning behind the chosen motivational aspect.'),
});
export type TagMotivationalAspectOutput = z.infer<typeof TagMotivationalAspectOutputSchema>;

export async function tagMotivationalAspect(input: TagMotivationalAspectInput): Promise<TagMotivationalAspectOutput> {
  return tagMotivationalAspectFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tagMotivationalAspectPrompt',
  input: {schema: TagMotivationalAspectInputSchema},
  output: {schema: TagMotivationalAspectOutputSchema},
  prompt: `You are an AI expert in motivational content. Your task is to analyze a given quote and identify the most relevant motivational aspect.

Quote: {{{quote}}}

Identify the primary motivational aspect of the quote and provide a brief explanation for your choice. Consider aspects like perseverance, self-confidence, discipline, resilience, etc.

Output the aspect and reasoning in the specified JSON format.`,
});

const tagMotivationalAspectFlow = ai.defineFlow(
  {
    name: 'tagMotivationalAspectFlow',
    inputSchema: TagMotivationalAspectInputSchema,
    outputSchema: TagMotivationalAspectOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
