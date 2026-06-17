'use server';
/**
 * @fileOverview A Genkit flow to generate practice quiz questions tailored to a student's lesson and skill level.
 *
 * - generatePracticeQuiz - A function that handles the practice quiz generation process.
 * - GeneratePracticeQuizInput - The input type for the generatePracticeQuiz function.
 * - GeneratePracticeQuizOutput - The return type for the generatePracticeQuiz function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuestionTypeSchema = z.enum(['multiple_choice', 'fill_in_the_blank', 'true_false', 'short_answer']);
const DifficultySchema = z.enum(['easy', 'medium', 'hard']);

const GeneratePracticeQuizInputSchema = z.object({
  lessonTopic: z.string().describe('The topic of the current lesson.'),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']).describe('The student\'s current skill level.'),
  numberOfQuestions: z.number().int().min(3).max(50).describe('The desired number of quiz questions (between 3 and 50).'),
  questionTypes: z.array(QuestionTypeSchema).describe('The types of questions to generate.').optional(),
});
export type GeneratePracticeQuizInput = z.infer<typeof GeneratePracticeQuizInputSchema>;

const GeneratePracticeQuizOutputSchema = z.object({
  questions: z.array(
    z.object({
      questionText: z.string().describe('The text of the quiz question.'),
      questionType: QuestionTypeSchema.describe('The type of the question.'),
      options: z.array(z.string()).describe('List of options for multiple choice questions.').optional(),
      correctAnswer: z.string().describe('The correct answer to the question.'),
      explanation: z.string().describe('A detailed explanation for the correct answer.'),
      difficulty: DifficultySchema.describe('The difficulty level of the question.'),
    })
  ).describe('An array of generated quiz questions.'),
});
export type GeneratePracticeQuizOutput = z.infer<typeof GeneratePracticeQuizOutputSchema>;

export async function generatePracticeQuiz(input: GeneratePracticeQuizInput): Promise<GeneratePracticeQuizOutput> {
  return generatePracticeQuizFlow(input);
}

const generatePracticeQuizPrompt = ai.definePrompt({
  name: 'generatePracticeQuizPrompt',
  input: { schema: GeneratePracticeQuizInputSchema },
  output: { schema: GeneratePracticeQuizOutputSchema },
  prompt: `You are an AI assistant specialized in generating educational quiz questions. Your task is to create a practice quiz tailored to a student's current lesson and skill level.

Generate a quiz with {{numberOfQuestions}} questions about the topic '{{{lessonTopic}}}'.
The student's skill level is '{{skillLevel}}'.

{{#if questionTypes}}
Use the following question types: {{#each questionTypes}}"{{this}}"{{#unless @last}}, {{/unless}}{{/each}}.
{{else}}
If no specific question types are requested, generate a mix of multiple choice, fill-in-the-blank, and true/false questions.
{{/if}}

Ensure each question has a clear question text, its type, the correct answer, a detailed explanation, and an appropriate difficulty level (easy, medium, or hard) for the specified skill level. For multiple choice questions, provide 4 options.

Example for a multiple_choice question:
{
  "questionText": "What is 2 + 2?",
  "questionType": "multiple_choice",
  "options": ["3", "4", "5", "6"],
  "correctAnswer": "4",
  "explanation": "2 + 2 equals 4. This is a basic arithmetic operation.",
  "difficulty": "easy"
}

Example for a fill_in_the_blank question:
{
  "questionText": "The capital of France is ______.",
  "questionType": "fill_in_the_blank",
  "correctAnswer": "Paris",
  "explanation": "Paris is the capital and most populous city of France.",
  "difficulty": "easy"
}

Example for a true_false question:
{
  "questionText": "The Earth is flat.",
  "questionType": "true_false",
  "correctAnswer": "False",
  "explanation": "The Earth is an oblate spheroid, which is a sphere that is slightly flattened at the poles and bulging at the equator.",
  "difficulty": "easy"
}

Example for a short_answer question:
{
  "questionText": "Explain the concept of photosynthesis in simple terms.",
  "questionType": "short_answer",
  "correctAnswer": "Photosynthesis is the process by which green plants use sunlight to convert carbon dioxide and water into food (sugars) and oxygen.",
  "explanation": "Photosynthesis is vital for plant growth and produces the oxygen we breathe. It involves chlorophyll absorbing light energy, which drives the conversion of CO2 and H2O into glucose and O2.",
  "difficulty": "medium"
}

Now, generate the quiz questions based on these instructions.`,
});

const generatePracticeQuizFlow = ai.defineFlow(
  {
    name: 'generatePracticeQuizFlow',
    inputSchema: GeneratePracticeQuizInputSchema,
    outputSchema: GeneratePracticeQuizOutputSchema,
  },
  async (input) => {
    const { output } = await generatePracticeQuizPrompt(input);
    if (!output) {
      throw new Error('Failed to generate quiz questions.');
    }
    return output;
  }
);
