'use server';

/**
 * @fileOverview Summarizes parking regulations for a given location using AI.
 *
 * - summarizeParkingRegulations - A function that summarizes parking regulations.
 * - SummarizeParkingRegulationsInput - The input type for the summarizeParkingRegulations function.
 * - SummarizeParkingRegulationsOutput - The return type for the summarizeParkingRegulations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeParkingRegulationsInputSchema = z.object({
  location: z.string().describe('The location for which to summarize parking regulations.'),
  parkingRegulations: z.string().describe('The parking regulations for the specified location.'),
});
export type SummarizeParkingRegulationsInput = z.infer<typeof SummarizeParkingRegulationsInputSchema>;

const SummarizeParkingRegulationsOutputSchema = z.object({
  summary: z.string().describe('A summarized and easy-to-read version of the parking regulations.'),
});
export type SummarizeParkingRegulationsOutput = z.infer<typeof SummarizeParkingRegulationsOutputSchema>;

export async function summarizeParkingRegulations(
  input: SummarizeParkingRegulationsInput
): Promise<SummarizeParkingRegulationsOutput> {
  return summarizeParkingRegulationsFlow(input);
}

const summarizeParkingRegulationsPrompt = ai.definePrompt({
  name: 'summarizeParkingRegulationsPrompt',
  input: {schema: SummarizeParkingRegulationsInputSchema},
  output: {schema: SummarizeParkingRegulationsOutputSchema},
  prompt: `Summarize the following parking regulations for the location {{{location}}}.\n\nRegulations: {{{parkingRegulations}}}\n\nSummary:`,
});

const summarizeParkingRegulationsFlow = ai.defineFlow(
  {
    name: 'summarizeParkingRegulationsFlow',
    inputSchema: SummarizeParkingRegulationsInputSchema,
    outputSchema: SummarizeParkingRegulationsOutputSchema,
  },
  async input => {
    const {output} = await summarizeParkingRegulationsPrompt(input);
    return output!;
  }
);
