'use server';
/**
 * @fileOverview TẦNG 5 — VOCABULARY & FLASHCARD GENERATOR
 * 
 * Trích xuất và tạo thẻ ghi nhớ từ nội dung bài học.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const VocabularyUnitSchema = z.object({
  word: z.string(),
  phonetic: z.string().optional(),
  definition: z.string(),
  example_en: z.string().optional(),
  example_vi: z.string(),
  difficulty: z.number().int().min(1).max(5)
});

const GenerateVocabInputSchema = z.object({
  sourceText: z.string().describe('Văn bản nguồn để trích xuất từ vựng'),
  subject: z.string(),
  grade: z.number().int(),
  wordCount: z.number().int().default(10)
});

export type GenerateVocabInput = z.infer<typeof GenerateVocabInputSchema>;

const GenerateVocabOutputSchema = z.object({
  units: z.array(VocabularyUnitSchema)
});

export type GenerateVocabOutput = z.infer<typeof GenerateVocabOutputSchema>;

const vocabPrompt = ai.definePrompt({
  name: 'vocabGeneratorPrompt',
  input: { schema: GenerateVocabInputSchema },
  output: { schema: GenerateVocabOutputSchema },
  prompt: `Bạn là Chuyên gia ngôn ngữ tại Kiddio. Hãy trích xuất từ vựng quan trọng từ văn bản sau.

MÔN HỌC: {{{subject}}}
LỚP: {{{grade}}}
VĂN BẢN NGUỒN:
{{{sourceText}}}

YÊU CẦU:
1. Trích xuất {{wordCount}} từ vựng/thuật ngữ quan trọng nhất.
2. Với môn Tiếng Anh: Cung cấp phiên âm (phonetic), nghĩa tiếng Việt và câu ví dụ song ngữ.
3. Với các môn khác: Tập trung vào thuật ngữ chuyên ngành và từ khó.
4. Định nghĩa phải đơn giản, dễ hiểu với học sinh lớp {{{grade}}}.
5. Đánh giá độ khó từ 1-5.

Output: Trả về JSON đúng cấu trúc Schema.`,
});

export const generateVocabularyFlow = ai.defineFlow(
  {
    name: 'generateVocabularyFlow',
    inputSchema: GenerateVocabInputSchema,
    outputSchema: GenerateVocabOutputSchema,
  },
  async (input) => {
    const { output } = await vocabPrompt(input, { model: 'googleai/gemini-2.5-flash' });
    if (!output) throw new Error('AI không thể trích xuất từ vựng.');
    return output;
  }
);
