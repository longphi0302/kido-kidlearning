'use server';
/**
 * @fileOverview TẦNG 5 — PERSONALIZED STORY GENERATOR
 * 
 * Tạo câu chuyện học tập dựa trên:
 * 1. Khái niệm tri thức (T2)
 * 2. Nhân vật & Chủ đề yêu thích (T4)
 * 3. DNA Học tập (T4)
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateStoryInputSchema = z.object({
  conceptId: z.string().describe('ID kiến thức cần dạy qua truyện'),
  studentId: z.string().optional(),
  overrideCharacter: z.string().optional(),
  overrideTopic: z.string().optional(),
  
  // Context từ pipeline
  knowledgeUnit: z.any().describe('Dữ liệu kiến thức từ T2'),
  studentBrain: z.any().optional().describe('Sở thích & DNA từ T4')
});

export type GenerateStoryInput = z.infer<typeof GenerateStoryInputSchema>;

const GenerateStoryOutputSchema = z.object({
  storyId: z.string(),
  title: z.string(),
  content: z.string().describe('Nội dung câu chuyện (300-500 từ)'),
  moral: z.string().describe('Bài học rút ra'),
  discussionQuestions: z.array(z.string()).describe('Câu hỏi thảo luận sau truyện')
});

export type GenerateStoryOutput = z.infer<typeof GenerateStoryOutputSchema>;

const storyPrompt = ai.definePrompt({
  name: 'storyGeneratorPrompt',
  input: { schema: GenerateStoryInputSchema },
  output: { schema: GenerateStoryOutputSchema },
  prompt: `Bạn là Nhà văn kể chuyện học tập tại Kiddio. Hãy viết một câu chuyện cá nhân hóa sâu sắc.

KIẾN THỨC CẦN DẠY (T2):
Tên: {{{knowledgeUnit.name}}}
Nội dung: {{{knowledgeUnit.content}}}

{{#if studentBrain}}
THÔNG TIN HỌC SINH (T4):
- Nhân vật yêu thích: {{#if overrideCharacter}}{{overrideCharacter}}{{else}}{{studentBrain.preferences.favorite_character}}{{/if}}
- Chủ đề yêu thích: {{#if overrideTopic}}{{overrideTopic}}{{else}}{{studentBrain.preferences.favorite_topics}}{{/if}}
- Tên học sinh: {{studentBrain.name}}
- DNA: {{studentBrain.dna.dna_type}} ({{#if studentBrain.dna.loves_stories}}Thích kể chuyện{{/if}})
{{/if}}

RÀNG BUỘC BẮT BUỘC:
1. Độ dài: 300-500 từ.
2. Nhân vật chính: Phải là nhân vật yêu thích của học sinh (ví dụ: Doraemon, Messi...).
3. Tích hợp kiến thức: Nhân vật DÙNG kiến thức {{{knowledgeUnit.name}}} để giải quyết một vấn đề thực tế trong truyện. Không giảng bài suông.
4. Ngôn ngữ: Hấp dẫn, phù hợp lứa tuổi tiểu học/THCS.
5. Kết thúc: Có bài học ý nghĩa.

Ví dụ: Nếu học về phân số và thích Doraemon, hãy kể về việc Doraemon dùng túi thần kỳ chia bánh cho Nobita theo tỉ lệ chính xác để giải quyết mâu thuẫn.

Output: Trả về JSON đúng cấu trúc Schema.`,
});

export const generatePersonalizedStoryFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedStoryFlow',
    inputSchema: GenerateStoryInputSchema,
    outputSchema: GenerateStoryOutputSchema,
  },
  async (input) => {
    const { output } = await storyPrompt(input, { model: 'googleai/gemini-2.5-flash' });
    if (!output) throw new Error('AI không thể sáng tác truyện.');
    return {
      ...output,
      storyId: Math.random().toString(36).substring(7)
    };
  }
);
