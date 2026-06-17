'use server';
/**
 * @fileOverview A Genkit flow for generating customized exam papers or homework assignments.
 *
 * - generateTeacherExam - A function that handles the exam generation process.
 * - GenerateTeacherExamInput - The input type for the generateTeacherExam function.
 * - GenerateTeacherExamOutput - The return type for the generateTeacherExam function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuestionTypeEnum = z.enum([
  'Multiple Choice',
  'Fill-in-the-blank',
  'True / False',
  'Matching',
  'Drag and Drop',
  'Sequencing',
  'Short Answer',
]);

const QuestionDifficultyEnum = z.enum(['Easy', 'Medium', 'Hard']);

const GenerateTeacherExamInputSchema = z.object({
  subjectOrChapter: z.string().describe('The subject or chapter for the exam.'),
  numQuestions: z
    .number()
    .min(3)
    .max(50)
    .describe('The total number of questions to generate (between 3 and 50).'),
  difficultyDistribution: z
    .object({
      easy: z.number().min(0).max(100).default(33).describe('Percentage of easy questions.'),
      medium: z.number().min(0).max(100).default(34).describe('Percentage of medium questions.'),
      hard: z.number().min(0).max(100).default(33).describe('Percentage of hard questions.'),
    })
    .refine(data => data.easy + data.medium + data.hard === 100, {
      message: 'Sum of easy, medium, and hard percentages must be 100.',
    })
    .describe('Distribution of question difficulty levels in percentages.'),
  questionTypes: z
    .array(QuestionTypeEnum)
    .min(1)
    .describe('An array of desired question types.'),
  totalPoints: z.number().optional().describe('Total points for the entire exam.'),
  timeLimitMinutes: z
    .number()
    .min(5)
    .max(180)
    .optional()
    .describe('Time limit for the exam in minutes (between 5 and 180).'),
  specialNotes: z
    .string()
    .max(500)
    .optional()
    .describe('Any special instructions or notes for the exam (max 500 characters).'),
});
export type GenerateTeacherExamInput = z.infer<typeof GenerateTeacherExamInputSchema>;

const QuestionOutputSchema = z.object({
  id: z.string().describe('Unique identifier for the question.'),
  text: z.string().describe('The question text.'),
  type: QuestionTypeEnum.describe('The type of question.'),
  difficulty: QuestionDifficultyEnum.describe('The difficulty level of the question.'),
  points: z.number().describe('Points assigned to this question.'),
  options: z.array(z.string()).optional().describe('Options for multiple choice questions.'),
  correctAnswer: z
    .union([
      z.string(),
      z.array(z.string()),
      z.record(z.string(), z.string()),
    ])
    .describe(
      'The correct answer. For Multiple Choice, Fill-in-the-blank, True/False, it is a string. For Matching/Sequencing, it is an array of strings. For Drag and Drop, it is a key-value pair of source-target.'
    ),
  explanation: z.string().describe('A detailed explanation for the correct answer.'),
});

const GenerateTeacherExamOutputSchema = z.object({
  title: z.string().describe('The title of the exam paper or assignment.'),
  instructions: z.string().describe('General instructions for the exam.'),
  questions: z.array(QuestionOutputSchema).describe('An array of generated questions.'),
});
export type GenerateTeacherExamOutput = z.infer<typeof GenerateTeacherExamOutputSchema>;

export async function generateTeacherExam(
  input: GenerateTeacherExamInput
): Promise<GenerateTeacherExamOutput> {
  return generateTeacherExamFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTeacherExamPrompt',
  input: { schema: GenerateTeacherExamInputSchema },
  output: { schema: GenerateTeacherExamOutputSchema },
  prompt: `You are an AI assistant specialized in creating educational assessments. Your task is to generate a customized exam paper or homework assignment based on the teacher's specifications.

Generate an exam with the following details:

Subject/Chapter: {{{subjectOrChapter}}}
Number of Questions: {{{numQuestions}}}

Difficulty Distribution:
  Easy: {{{difficultyDistribution.easy}}}%
  Medium: {{{difficultyDistribution.medium}}}%
  Hard: {{{difficultyDistribution.hard}}}%

Question Types: {{#each questionTypes}}- {{this}}
{{/each}}

{{#if totalPoints}}Total Points: {{{totalPoints}}}
{{/if}}

{{#if timeLimitMinutes}}Time Limit: {{{timeLimitMinutes}}} minutes
{{/if}}

{{#if specialNotes}}Special Notes:
{{{specialNotes}}}
{{/if}}

For each question, ensure it has a unique ID, the question text, its type, difficulty, points, the correct answer, and a clear explanation. For multiple-choice questions, provide a list of options. Ensure the total number of questions matches numQuestions and the difficulty distribution is respected.

The output MUST be a valid JSON object matching the GenerateTeacherExamOutputSchema.`, // Using schema for guidance
});

const generateTeacherExamFlow = ai.defineFlow(
  {
    name: 'generateTeacherExamFlow',
    inputSchema: GenerateTeacherExamInputSchema,
    outputSchema: GenerateTeacherExamOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI failed to generate exam output.');
    }
    return output;
  }
);
