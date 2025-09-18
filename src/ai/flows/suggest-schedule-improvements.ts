'use server';

/**
 * @fileOverview A flow that analyzes the class schedule and suggests improvements.
 *
 * - suggestScheduleImprovements - A function that takes a schedule and returns improvement suggestions.
 * - SuggestScheduleImprovementsInput - The input type for the suggestScheduleImprovements function.
 * - SuggestScheduleImprovementsOutput - The return type for the suggestScheduleImprovements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestScheduleImprovementsInputSchema = z.object({
  schedule: z.string().describe('The class schedule in JSON format.'),
  classrooms: z.string().describe('The classrooms data in JSON format.'),
  faculties: z.string().describe('The faculties data in JSON format.'),
  batches: z.string().describe('The batches data in JSON format.'),
  subjects: z.string().describe('The subjects data in JSON format.'),
});
export type SuggestScheduleImprovementsInput = z.infer<
  typeof SuggestScheduleImprovementsInputSchema
>;

const SuggestScheduleImprovementsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('Suggestions for improving the class schedule.'),
});
export type SuggestScheduleImprovementsOutput = z.infer<
  typeof SuggestScheduleImprovementsOutputSchema
>;

export async function suggestScheduleImprovements(
  input: SuggestScheduleImprovementsInput
): Promise<SuggestScheduleImprovementsOutput> {
  return suggestScheduleImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestScheduleImprovementsPrompt',
  input: {schema: SuggestScheduleImprovementsInputSchema},
  output: {schema: SuggestScheduleImprovementsOutputSchema},
  prompt: `You are a scheduling assistant. Analyze the provided class schedule and suggest improvements to optimize classroom usage and minimize faculty conflicts.

Class Schedule: {{{schedule}}}
Classrooms: {{{classrooms}}}
Faculties: {{{faculties}}}
Batches: {{{batches}}}
Subjects: {{{subjects}}}

Provide specific and actionable suggestions.
`, config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const suggestScheduleImprovementsFlow = ai.defineFlow(
  {
    name: 'suggestScheduleImprovementsFlow',
    inputSchema: SuggestScheduleImprovementsInputSchema,
    outputSchema: SuggestScheduleImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
