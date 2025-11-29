'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing the sentiment of feedback.
 *
 * It includes:
 * - analyzeFeedbackSentiment: A function to analyze the sentiment of a given feedback text.
 * - AnalyzeFeedbackSentimentInput: The input type for the analyzeFeedbackSentiment function.
 * - AnalyzeFeedbackSentimentOutput: The output type for the analyzeFeedbackSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeFeedbackSentimentInputSchema = z.object({
  feedbackText: z
    .string()
    .describe('The feedback text to analyze.'),
});
export type AnalyzeFeedbackSentimentInput = z.infer<typeof AnalyzeFeedbackSentimentInputSchema>;

const AnalyzeFeedbackSentimentOutputSchema = z.object({
  sentiment: z
    .string()
    .describe('The sentiment of the feedback (positive, negative, or neutral).'),
  confidence: z
    .number()
    .describe('The confidence level of the sentiment analysis (0 to 1).'),
});
export type AnalyzeFeedbackSentimentOutput = z.infer<typeof AnalyzeFeedbackSentimentOutputSchema>;

export async function analyzeFeedbackSentiment(input: AnalyzeFeedbackSentimentInput): Promise<AnalyzeFeedbackSentimentOutput> {
  return analyzeFeedbackSentimentFlow(input);
}

const analyzeFeedbackSentimentPrompt = ai.definePrompt({
  name: 'analyzeFeedbackSentimentPrompt',
  input: {schema: AnalyzeFeedbackSentimentInputSchema},
  output: {schema: AnalyzeFeedbackSentimentOutputSchema},
  prompt: `Analyze the sentiment of the following feedback text:

Feedback: {{{feedbackText}}}

Determine whether the sentiment is positive, negative, or neutral.  Also, provide a confidence level between 0 and 1 representing the certainty of your sentiment analysis.

Output in JSON format:
{
  "sentiment": "[positive|negative|neutral]",
  "confidence": 0.0
}
`,
});

const analyzeFeedbackSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeFeedbackSentimentFlow',
    inputSchema: AnalyzeFeedbackSentimentInputSchema,
    outputSchema: AnalyzeFeedbackSentimentOutputSchema,
  },
  async input => {
    const {output} = await analyzeFeedbackSentimentPrompt(input);
    return output!;
  }
);
