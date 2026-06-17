
'use server';

/**
 * @fileOverview TẦNG 2 — KNOWLEDGE EXTRACTION ENGINE
 * 
 * Flow này nhận nội dung thô và trích xuất các đơn vị kiến thức có cấu trúc.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const KnowledgeUnitSchema = z.object({
  type: z.enum(['concept', 'definition', 'example', 'formula', 'exercise', 'skill', 'fact', 'rule']),
  name: z.string().describe('Tên ngắn gọn của đơn vị kiến thức.'),
  content: z.string().describe('Nội dung chi tiết của kiến thức.'),
  difficulty: z.number().min(1).max(5).describe('Độ khó ước tính (1-5).'),
  confidence: z.number().describe('Mức độ tin cậy của AI (0-1).'),
});

const ExtractKnowledgeInputSchema = z.object({
  text: z.string().describe('Nội dung văn bản thô cần trích xuất.'),
  subject: z.string().describe('Môn học.'),
  grade: z.number().describe('Khối lớp.'),
});

export type ExtractKnowledgeInput = z.infer<typeof ExtractKnowledgeInputSchema>;

const ExtractKnowledgeOutputSchema = z.object({
  units: z.array(KnowledgeUnitSchema),
});

export type ExtractKnowledgeOutput = z.infer<typeof ExtractKnowledgeOutputSchema>;

const extractPrompt = ai.definePrompt({
  name: 'extractKnowledgePrompt',
  input: { schema: ExtractKnowledgeInputSchema },
  output: { schema: ExtractKnowledgeOutputSchema },
  prompt: `Bạn là một chuyên gia giáo dục AI. Nhiệm vụ của bạn là trích xuất kiến thức có cấu trúc từ tài liệu thô.

Môn học: {{{subject}}}
Khối lớp: {{{grade}}}

Nội dung:
{{{text}}}

Yêu cầu trích xuất:
1. Phân loại thành: Khái niệm (concept), Định nghĩa (definition), Ví dụ (example), Công thức (formula), Bài tập (exercise), Kỹ năng (skill), Sự thật (fact), hoặc Quy tắc (rule).
2. Với Bài tập, hãy trích xuất cả đề bài.
3. Đánh giá độ khó dựa trên khối lớp {{{grade}}}.
4. Đảm bảo ngôn ngữ phù hợp với học sinh tiểu học/trung học.
`,
});

export async function extractKnowledge(input: ExtractKnowledgeInput): Promise<ExtractKnowledgeOutput> {
  const { output } = await extractPrompt(input, { model: 'googleai/gemini-1.5-pro' });
  if (!output) throw new Error('AI failed to extract knowledge.');
  return output;
}

export const extractKnowledgeFlow = ai.defineFlow(
  {
    name: 'extractKnowledgeFlow',
    inputSchema: ExtractKnowledgeInputSchema,
    outputSchema: ExtractKnowledgeOutputSchema,
  },
  async (input) => {
    return extractKnowledge(input);
  }
);
