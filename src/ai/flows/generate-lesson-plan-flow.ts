'use server';
/**
 * @fileOverview A Genkit flow for generating detailed lesson plans based on teacher input.
 *
 * - generateLessonPlan - A function that handles the lesson plan generation process.
 * - GenerateLessonPlanInput - The input type for the generateLessonPlan function.
 * - GenerateLessonPlanOutput - The return type for the generateLessonPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TeachingProcessPhaseSchema = z.enum([
  'Khởi động',
  'Dạy bài mới',
  'Luyện tập',
  'Củng cố',
]);

const GenerateLessonPlanInputSchema = z.object({
  topic: z.string().describe('The topic or specific lesson title.'),
  grade: z.string().describe('The grade level for the lesson plan (e.g., "Lớp 3", "Lớp 7").'),
  subject: z.string().describe('The academic subject (e.g., "Toán", "Tiếng Việt", "Tiếng Anh").'),
  durationMinutes: z.number().int().min(20).max(120).describe('The estimated duration of the lesson in minutes (between 20 and 120 minutes).'),
  objectives: z.array(z.string()).optional().describe('Optional: Specific learning objectives for the lesson.'),
  teachingMethods: z.array(z.string()).optional().describe('Optional: Preferred teaching methods (e.g., "Thuyết trình", "Thảo luận nhóm", "Thực hành", "Hỏi đáp").'),
});

export type GenerateLessonPlanInput = z.infer<typeof GenerateLessonPlanInputSchema>;

const GenerateLessonPlanOutputSchema = z.object({
  title: z.string().describe('The title of the lesson plan.'),
  grade: z.string().describe('The grade level.'),
  subject: z.string().describe('The academic subject.'),
  durationMinutes: z.number().int().describe('The estimated duration of the lesson in minutes.'),
  objectives: z.array(z.string()).describe('Specific learning objectives for the lesson.'),
  preparation: z.object({
    teacher: z.array(z.string()).describe('Materials and preparations needed by the teacher.'),
    student: z.array(z.string()).describe('Materials and preparations needed by the students.'),
  }).describe('Preparation details for teacher and students.'),
  teachingProcess: z.array(
    z.object({
      phase: TeachingProcessPhaseSchema.describe('The phase of the teaching process (e.g., Khởi động, Dạy bài mới, Luyện tập, Củng cố).'),
      durationMinutes: z.number().int().describe('Estimated duration for this phase in minutes.'),
      activities: z.array(z.string()).describe('Detailed activities for this phase.'),
    })
  ).describe('The step-by-step teaching process.'),
  assessmentQuestions: z.array(z.string()).max(5).describe('Up to 5 suggested questions to check understanding.'),
  homework: z.array(z.string()).describe('Suggested homework assignments.'),
  notes: z.string().optional().describe('Optional: Additional notes or tips for the teacher.'),
});

export type GenerateLessonPlanOutput = z.infer<typeof GenerateLessonPlanOutputSchema>;

export async function generateLessonPlan(input: GenerateLessonPlanInput): Promise<GenerateLessonPlanOutput> {
  return generateLessonPlanFlow(input);
}

const lessonPlanPrompt = ai.definePrompt({
  name: 'lessonPlanPrompt',
  input: { schema: GenerateLessonPlanInputSchema },
  output: { schema: GenerateLessonPlanOutputSchema },
  prompt: `Bạn là một trợ lý giáo viên AI chuyên nghiệp, có khả năng soạn giáo án chi tiết và cấu trúc hóa.
Bạn sẽ tạo một giáo án dựa trên thông tin sau. Hãy đảm bảo giáo án được viết bằng tiếng Việt và tuân thủ chặt chẽ cấu trúc JSON đầu ra yêu cầu.

Thông tin đầu vào:
- Chủ đề/Bài học: {{{topic}}}
- Lớp: {{{grade}}}
- Môn học: {{{subject}}}
- Thời lượng dự kiến: {{{durationMinutes}}} phút
{{#if objectives}}- Mục tiêu bài học (nếu có): {{#each objectives}}- {{{this}}}{{/each}}{{/if}}
{{#if teachingMethods}}- Phương pháp dạy học ưa thích: {{#each teachingMethods}}- {{{this}}}{{/each}}{{/if}}

Nếu mục tiêu bài học không được cung cấp, hãy tự động tạo ra các mục tiêu phù hợp. Hãy cấu trúc giáo án theo các phần sau:
1. Mục tiêu bài học: Học sinh sẽ biết gì và làm được gì sau bài học.
2. Chuẩn bị: Giáo viên cần chuẩn bị gì và học sinh cần chuẩn bị gì.
3. Tiến trình dạy học: Chia thành các pha chính như 'Khởi động', 'Dạy bài mới', 'Luyện tập', 'Củng cố' với thời lượng và hoạt động cụ thể cho từng pha.
4. Câu hỏi kiểm tra hiểu bài: 5 câu hỏi gợi ý để kiểm tra sự hiểu bài của học sinh.
5. Bài tập về nhà: Gợi ý các bài tập cần làm ở nhà.
6. Ghi chú (tùy chọn): Các ghi chú hoặc mẹo bổ sung cho giáo viên.

Đảm bảo tất cả các trường trong cấu trúc JSON đầu ra đều được điền đầy đủ và phù hợp với thông tin đã cho. Các danh sách (objectives, teacher/student preparation, activities, assessmentQuestions, homework) phải được điền bằng các mục riêng biệt.
`,
});

const generateLessonPlanFlow = ai.defineFlow(
  {
    name: 'generateLessonPlanFlow',
    inputSchema: GenerateLessonPlanInputSchema,
    outputSchema: GenerateLessonPlanOutputSchema,
  },
  async (input) => {
    const { output } = await lessonPlanPrompt(input, { model: 'googleai/gemini-1.5-pro-flash' }); // Explicitly using gemini-1.5-pro-flash as it's often better for structured output than default gemini-2.5-flash.
    if (!output) {
      throw new Error('AI failed to generate a lesson plan.');
    }
    return output;
  }
);
