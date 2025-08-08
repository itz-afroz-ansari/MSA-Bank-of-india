// SpendingInsightsFlow.ts
'use server';

/**
 * @fileOverview AI-powered spending insights flow.
 *
 * This file defines a Genkit flow that analyzes user transaction history and provides a summary of their spending habits.
 *
 * @exports analyzeSpendingHabits - An asynchronous function that initiates the spending analysis flow.
 * @exports SpendingInsightsInput - The input type for the analyzeSpendingHabits function, defining the structure of the transaction history data.
 * @exports SpendingInsightsOutput - The output type for the analyzeSpendingHabits function, defining the structure of the spending habits summary.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for the spending insights flow.
 * Defines the structure of the transaction history data.
 */
const SpendingInsightsInputSchema = z.object({
  transactionHistory: z
    .string()
    .describe(
      'A string containing the transaction history of the user. Each transaction should be on a new line. Include the date, description, and amount for each transaction.'
    ),
});

/**
 * Type definition for the input of the spending insights flow.
 */
export type SpendingInsightsInput = z.infer<typeof SpendingInsightsInputSchema>;

/**
 * Output schema for the spending insights flow.
 * Defines the structure of the spending habits summary.
 */
const SpendingInsightsOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A summary of the users spending habits based on their transaction history, highlighting key spending patterns.'
    ),
});

/**
 * Type definition for the output of the spending insights flow.
 */
export type SpendingInsightsOutput = z.infer<typeof SpendingInsightsOutputSchema>;

/**
 * Asynchronous function to analyze spending habits.
 *
 * @param {SpendingInsightsInput} input - The input object containing the transaction history.
 * @returns {Promise<SpendingInsightsOutput>} - A promise that resolves to an object containing the spending habits summary.
 */
export async function analyzeSpendingHabits(
  input: SpendingInsightsInput
): Promise<SpendingInsightsOutput> {
  return spendingInsightsFlow(input);
}

/**
 * Prompt definition for generating spending insights.
 */
const spendingInsightsPrompt = ai.definePrompt({
  name: 'spendingInsightsPrompt',
  input: {schema: SpendingInsightsInputSchema},
  output: {schema: SpendingInsightsOutputSchema},
  prompt: `Analyze the following transaction history and provide a summary of the user's spending habits, highlighting key spending patterns.\n\nTransaction History:\n{{{transactionHistory}}}`,
});

/**
 * Genkit flow definition for analyzing spending insights.
 */
const spendingInsightsFlow = ai.defineFlow(
  {
    name: 'spendingInsightsFlow',
    inputSchema: SpendingInsightsInputSchema,
    outputSchema: SpendingInsightsOutputSchema,
  },
  async input => {
    const {output} = await spendingInsightsPrompt(input);
    return output!;
  }
);
