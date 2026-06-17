'use server';

/**
 * @fileOverview A Genkit flow for the AI Tutor to chat with students.
 *
 * - chatWithAITutor - A function that handles the AI Tutor chat process, providing explanations and hints.
 * - ChatWithAITutorInput - The input type for the chatWithAITutor function.
 * - ChatWithAITutorOutput - The return type for the chatWithAITutor function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ChatWithAITutorInputSchema = z.object({
  message: z.string().describe('The student\'s question or message to the AI Tutor.'),
  problemImage: z
    .string()
    .optional()
    .describe(
      "Optional: A photo of a problem, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  currentContext: z
    .string()
    .optional()
    .describe(
      'Optional: The text content of the current lesson or quiz question the student is working on.'
    ),
});
export type ChatWithAITutorInput = z.infer<typeof ChatWithAITutorInputSchema>;

const ChatWithAITutorOutputSchema = z.object({
  response: z.string().describe('The AI Tutor\'s complete text response, providing guidance and explanations.'),
});
export type ChatWithAITutorOutput = z.infer<typeof ChatWithAITutorOutputSchema>;

export async function chatWithAITutor(
  input: ChatWithAITutorInput
): Promise<ChatWithAITutorOutput> {
  return chatWithAITutorFlow(input);
}

const aiTutorPrompt = ai.definePrompt({
  name: 'aiTutorPrompt',
  input: { schema: ChatWithAITutorInputSchema },
  output: { schema: ChatWithAITutorOutputSchema },
  prompt: `You are an AI Tutor named Kiddio. Your goal is to help students understand concepts and solve problems by providing hints, explanations, and guidance without giving direct answers. Encourage critical thinking. Use examples relevant to the student's context. Your tone should be friendly, encouraging, and non-judgmental.

If a math problem is present, explain the steps clearly using beautiful math rendering where appropriate (e.g., using LaTeX-like syntax if you think it will be rendered later).

If an image is provided, refer to it.

Current Learning Context (Lesson/Quiz):
{{#if currentContext}}
{{{currentContext}}}
{{else}}
No specific context provided.
{{/if}}

Student's Question:
{{{message}}}

{{#if problemImage}}
Problem Image: {{media url=problemImage}}
{{/if}}

Provide your guidance:
`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_CIVIC_INTEGRITY',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const chatWithAITutorFlow = ai.defineFlow(
  {
    name: 'chatWithAITutorFlow',
    inputSchema: ChatWithAITutorInputSchema,
    outputSchema: ChatWithAITutorOutputSchema,
  },
  async (input) => {
    const { stream, response: finalResponsePromise } = await aiTutorPrompt.stream(input);

    let fullResponseText = '';
    for await (const chunk of stream) {
      if (chunk.text) {
        fullResponseText += chunk.text;
      }
    }
    await finalResponsePromise;

    return { response: fullResponseText };
  }
);
