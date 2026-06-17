'use server';
/**
 * @fileOverview A Genkit flow that generates similar homework problems from an uploaded image.
 *
 * - generateSimilarHomeworkProblems - A function that handles the generation of similar homework problems.
 * - GenerateSimilarHomeworkProblemsInput - The input type for the generateSimilarHomeworkProblems function.
 * - GenerateSimilarHomeworkProblemsOutput - The return type for the generateSimilarHomeworkProblems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSimilarHomeworkProblemsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of homework problems, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  subject: z.string().describe('The subject of the homework problems (e.g., Math, Vietnamese).'),
  gradeLevel: z.string().describe('The grade level of the student (e.g., Lớp 1, Lớp 5).'),
});
export type GenerateSimilarHomeworkProblemsInput = z.infer<typeof GenerateSimilarHomeworkProblemsInputSchema>;

const GenerateSimilarHomeworkProblemsOutputSchema = z.object({
  problems: z.array(
    z.object({
      question: z.string().describe('The question for the generated practice problem.'),
      answer: z.string().describe('The correct answer to the practice problem.'),
      explanation: z.string().describe('A step-by-step explanation of how to solve the problem.'),
    })
  ).describe('An array of generated practice problems similar to the ones in the homework image.'),
});
export type GenerateSimilarHomeworkProblemsOutput = z.infer<typeof GenerateSimilarHomeworkProblemsOutputSchema>;

export async function generateSimilarHomeworkProblems(
  input: GenerateSimilarHomeworkProblemsInput
): Promise<GenerateSimilarHomeworkProblemsOutput> {
  return generateSimilarHomeworkProblemsFlow(input);
}

const generateSimilarHomeworkProblemsPrompt = ai.definePrompt({
  name: 'generateSimilarHomeworkProblemsPrompt',
  input: {schema: GenerateSimilarHomeworkProblemsInputSchema},
  output: {schema: GenerateSimilarHomeworkProblemsOutputSchema},
  prompt: `You are an expert tutor specializing in creating practice problems similar to given examples.

Analyze the provided homework image to identify the type of problems, the subject ({{{subject}}}), and the grade level ({{{gradeLevel}}}).

Your task is to generate 5 new practice problems that are similar in concept and difficulty to the problems found in the image.

For each generated problem, provide:
- The question.
- The correct answer.
- A step-by-step explanation.

Homework Image: {{media url=photoDataUri}}`,
});

const generateSimilarHomeworkProblemsFlow = ai.defineFlow(
  {
    name: 'generateSimilarHomeworkProblemsFlow',
    inputSchema: GenerateSimilarHomeworkProblemsInputSchema,
    outputSchema: GenerateSimilarHomeworkProblemsOutputSchema,
  },
  async (input) => {
    const {output} = await generateSimilarHomeworkProblemsPrompt(input);
    if (!output) {
      throw new Error('Failed to generate similar homework problems.');
    }
    return output;
  }
);
