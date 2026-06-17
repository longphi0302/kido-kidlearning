'use server';
/**
 * @fileOverview TẦNG 5 — LESSON GENERATOR (AI ENGINE)
 * 
 * Flow này là trái tim của việc tạo nội dung cá nhân hóa. 
 * Nó tổng hợp dữ liệu từ:
 * 1. Knowledge Base (T2) - Nội dung kiến thức
 * 2. Skill Graph (T3) - Lộ trình và liên kết
 * 3. Student Brain (T4) - DNA, sở thích và năng lực thực tế
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const LessonSectionTypeSchema = z.enum([
  'hook', 
  'concept', 
  'example', 
  'guided_practice', 
  'independent_practice', 
  'summary'
]);

const GenerateLessonInputSchema = z.object({
  skillId: z.string().describe('ID của kỹ năng cần dạy từ Skill Graph'),
  studentId: z.string().optional().describe('ID học sinh để cá nhân hóa'),
  lessonType: z.enum(['new_concept', 'practice', 'review', 'challenge']).default('new_concept'),
  targetDuration: z.number().int().describe('Thời lượng mục tiêu (phút)'),
  
  // Context được cung cấp từ các tầng trước (T2, T3, T4)
  knowledgeContext: z.array(z.any()).describe('Dữ liệu từ Knowledge Base (T2)'),
  skillContext: z.any().describe('Dữ liệu từ Skill Graph (T3)'),
  studentBrain: z.any().optional().describe('Dữ liệu từ Student Brain (T4)')
});

export type GenerateLessonInput = z.infer<typeof GenerateLessonInputSchema>;

const LessonSectionSchema = z.object({
  type: LessonSectionTypeSchema,
  order: z.number().int(),
  title: z.string(),
  content: z.string().describe('Nội dung Markdown hỗ trợ hình ảnh [IMAGE_REF]'),
  estimatedMinutes: z.number(),
  exercises: z.array(z.string()).optional().describe('Danh sách ID bài tập liên kết')
});

const GenerateLessonOutputSchema = z.object({
  id: z.string(),
  title: z.string(),
  subject: z.string(),
  grade: z.number().int(),
  sections: z.array(LessonSectionSchema),
  metadata: z.object({
    dnaUsed: z.string().optional(),
    characterUsed: z.string().optional(),
    topicUsed: z.string().optional()
  })
});

export type GenerateLessonOutput = z.infer<typeof GenerateLessonOutputSchema>;

export async function generatePersonalizedLesson(input: GenerateLessonInput): Promise<GenerateLessonOutput> {
  return generatePersonalizedLessonFlow(input);
}

const lessonPrompt = ai.definePrompt({
  name: 'lessonGeneratorPrompt',
  input: { schema: GenerateLessonInputSchema },
  output: { schema: GenerateLessonOutputSchema },
  prompt: `Bạn là Hệ thống Kiến tạo Bài học Cá nhân hóa tại Kiddio. Nhiệm vụ của bạn là tạo một bài học học tập sâu sắc và hấp dẫn.

DỮ LIỆU ĐẦU VÀO:
- Kỹ năng mục tiêu: {{{skillContext.name}}}
- Loại bài học: {{lessonType}}
- Thời lượng: {{targetDuration}} phút
- Đơn vị kiến thức (T2): {{#each knowledgeContext}}- [{{type}}] {{name}}: {{content}}
{{/each}}
- Lộ trình kỹ năng (T3): Tiền đề là {{{skillContext.prerequisites}}}, Mở khóa tiếp theo là {{{skillContext.unlocks}}}

{{#if studentBrain}}
THÔNG TIN HỌC SINH (T4):
- DNA: {{studentBrain.dna.dna_type}} (Visual: {{studentBrain.dna.visual}}, Stories: {{studentBrain.dna.loves_stories}})
- Sở thích: Nhân vật {{studentBrain.preferences.favorite_character}}, Chủ đề {{studentBrain.preferences.favorite_topics}}
- Năng lực: Trình độ hiện tại {{studentBrain.skill_mastery.score}}, Các lỗi hay gặp: {{studentBrain.error_patterns}}
{{/if}}

YÊU CẦU CẤU TRÚC (Bắt buộc 6 phần):
1. HOOK (5-10%): Sử dụng Storytelling dựa trên sở thích học sinh (nhân vật, chủ đề) để tạo tò mò.
2. CONCEPT INTRODUCTION (20-25%): Giải thích khái niệm dựa trên dữ liệu T2. Nếu DNA Visual cao, hãy mô tả hình ảnh sinh động.
3. WORKED EXAMPLES (20-25%): Trình bày các ví dụ từ dễ đến khó. Gắn bối cảnh vào sở thích học sinh.
4. GUIDED PRACTICE (20-25%): Đưa ra các bài tập có gợi ý (hints) từng bước.
5. INDEPENDENT PRACTICE (15-20%): Các bài tập tự luyện không có gợi ý để đánh giá năng lực.
6. SUMMARY (5-10%): Chốt lại kiến thức và preview kỹ năng sẽ mở khóa tiếp theo.

Ngôn ngữ: Tiếng Việt, phù hợp với độ tuổi học sinh.
Output: Trả về JSON đúng cấu trúc Schema.`,
});

export const generatePersonalizedLessonFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedLessonFlow',
    inputSchema: GenerateLessonInputSchema,
    outputSchema: GenerateLessonOutputSchema,
  },
  async (input) => {
    const { output } = await lessonPrompt(input, { model: 'googleai/gemini-2.5-flash' });
    if (!output) throw new Error('AI không thể tạo bài học.');
    return {
      ...output,
      id: Math.random().toString(36).substring(7)
    };
  }
);
