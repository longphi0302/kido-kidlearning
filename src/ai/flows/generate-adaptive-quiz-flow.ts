'use server';
/**
 * @fileOverview TẦNG 5 — ADAPTIVE QUIZ GENERATOR
 * 
 * Flow này tạo bài kiểm tra thích ứng dựa trên:
 * 1. Skill IDs (T3)
 * 2. Student Brain (T4) - độ khó thích ứng & lỗi hay gặp
 * 3. Knowledge Base (T2) - nguồn câu hỏi/bài tập
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuestionTypeSchema = z.enum([
  'multiple_choice', 
  'fill_in_the_blank', 
  'true_false', 
  'matching', 
  'drag_drop', 
  'short_answer'
]);

const GenerateQuizInputSchema = z.object({
  skillIds: z.array(z.string()).describe('Danh sách các kỹ năng cần kiểm tra'),
  studentId: z.string().optional(),
  questionCount: z.number().int().min(3).max(50).default(10),
  difficultyDistribution: z.object({
    easy: z.number().default(30),
    medium: z.number().default(50),
    hard: z.number().default(20)
  }),
  quizMode: z.enum(['practice', 'test', 'adaptive']).default('practice'),
  
  // Context từ pipeline
  knowledgeContext: z.array(z.any()).describe('Bài tập/Kiến thức từ T2'),
  studentBrain: z.any().optional().describe('Năng lực & lỗi sai từ T4')
});

export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const QuizQuestionSchema = z.object({
  id: z.string(),
  questionText: z.string(),
  questionType: QuestionTypeSchema,
  options: z.array(z.string()).optional(),
  correctAnswer: z.string(),
  explanation: z.string(),
  hint: z.string().optional(),
  difficulty: z.number().int().min(1).max(5),
  skillId: z.string(),
  knowledgeUnitId: z.string()
});

const GenerateQuizOutputSchema = z.object({
  quizId: z.string(),
  title: z.string(),
  questions: z.array(QuizQuestionSchema)
});

export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

const quizPrompt = ai.definePrompt({
  name: 'quizGeneratorPrompt',
  input: { schema: GenerateQuizInputSchema },
  output: { schema: GenerateQuizOutputSchema },
  prompt: `Bạn là Chuyên gia Khảo thí tại Kiddio. Nhiệm vụ của bạn là tạo một bài Quiz cá nhân hóa.

DỮ LIỆU ĐẦU VÀO:
- Kỹ năng mục tiêu: {{#each skillIds}}{{this}}, {{/each}}
- Chế độ: {{quizMode}}
- Số câu: {{questionCount}}
- Phân bổ độ khó: Dễ {{difficultyDistribution.easy}}%, Trung bình {{difficultyDistribution.medium}}%, Khó {{difficultyDistribution.hard}}%

NGUỒN KIẾN THỨC (T2):
{{#each knowledgeContext}}
- [{{type}}] {{name}}: {{content}} (Độ khó: {{difficulty}})
{{/each}}

{{#if studentBrain}}
THÔNG TIN HỌC SINH (T4):
- Điểm hiện tại: {{studentBrain.skill_mastery.score}}
- Lỗi hay gặp: {{studentBrain.error_patterns}}
- DNA: {{studentBrain.dna.dna_type}}
{{/if}}

YÊU CẦU:
1. Ưu tiên sử dụng các bài tập (exercise) có sẵn trong Nguồn kiến thức.
2. Nếu thiếu câu hỏi, hãy tự tạo mới dựa trên khái niệm (concept) và quy tắc (rule) trong T2.
3. Nếu học sinh hay sai lỗi X, hãy tạo ít nhất 2 câu hỏi tập trung vào việc sửa lỗi đó.
4. Đảm bảo ngôn ngữ phù hợp với độ tuổi lớp {{grade}}.
5. Với multiple_choice, cung cấp 4 phương án nhiễu logic.

Output: Trả về JSON đúng cấu trúc Schema.`,
});

export const generateAdaptiveQuizFlow = ai.defineFlow(
  {
    name: 'generateAdaptiveQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async (input) => {
    const { output } = await quizPrompt(input, { model: 'googleai/gemini-2.5-flash' });
    if (!output) throw new Error('AI không thể tạo Quiz.');
    return {
      ...output,
      quizId: Math.random().toString(36).substring(7)
    };
  }
);
