// src/ai/flows/generate-blog-suggestions.ts
'use server';

/**
 * @fileOverview Generates cybersecurity blog suggestions based on a draft blog post.
 *
 * - generateBlogSuggestions - A function that generates blog suggestions.
 * - GenerateBlogSuggestionsInput - The input type for the generateBlogSuggestions function.
 * - GenerateBlogSuggestionsOutput - The return type for the generateBlogSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogSuggestionsInputSchema = z.object({
  blogContent: z
    .string()
    .describe('The content of the draft cybersecurity blog post.'),
});
export type GenerateBlogSuggestionsInput = z.infer<
  typeof GenerateBlogSuggestionsInputSchema
>;

const GenerateBlogSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of suggested cybersecurity blog post titles.'),
});
export type GenerateBlogSuggestionsOutput = z.infer<
  typeof GenerateBlogSuggestionsOutputSchema
>;

export async function generateBlogSuggestions(
  input: GenerateBlogSuggestionsInput
): Promise<GenerateBlogSuggestionsOutput> {
  return generateBlogSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBlogSuggestionsPrompt',
  input: {schema: GenerateBlogSuggestionsInputSchema},
  output: {schema: GenerateBlogSuggestionsOutputSchema},
  prompt: `You are a cybersecurity expert and content creator.

  Based on the following draft blog post, suggest three related blog post titles that would expand on the topic and create a cohesive series of articles.

  Draft Blog Post Content:
  {{blogContent}}

  Please provide the suggestions as a numbered list.
  `,
});

const generateBlogSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateBlogSuggestionsFlow',
    inputSchema: GenerateBlogSuggestionsInputSchema,
    outputSchema: GenerateBlogSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
