
'use server';

/**
 * @fileOverview TẦNG 2 — KNOWLEDGE EXTRACTION ENGINE
 * 
 * Flow này nhận Raw Content từ Tầng 1 và trích xuất các đơn vị kiến thức có cấu trúc.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const KnowledgeUnitSchema = z.object({
  type: z.enum(['concept', 'definition', 'example', 'formula', 'exercise', 'skill', 'fact', 'rule']),
  name: z.string().describe('Tên ngắn gọn của đơn vị kiến thức (dưới 100 ký tự).'),
  content: z.string().describe('Nội dung chi tiết của đơn vị kiến thức.'),
  difficulty: z.number().min(1).max(5).describe('Độ khó từ 1-5.'),
  tags: z.array(z.string()).describe('Các từ khóa liên quan.'),
  confidence: z.number().describe('Mức độ tự tin của AI (0.0 - 1.0).'),
});

const ExtractKnowledgeInputSchema = z.object({
  segments: z.array(z.object({
    content: z.string(),
    metadata: z.any().optional(),
  })),
  subject: z.string(),
  grade: z.number(),
});

export type ExtractKnowledgeInput = z.infer<typeof ExtractKnowledgeInputSchema>;

const ExtractKnowledgeOutputSchema = z.object({
  knowledgeUnits: z.array(KnowledgeUnitSchema),
});

export type ExtractKnowledgeOutput = z.infer<typeof ExtractKnowledgeOutputSchema>;

export async function extractKnowledge(input: ExtractKnowledgeInput): Promise<ExtractKnowledgeOutput> {
  return extractKnowledgeFlow(input);
}

const extractPrompt = ai.definePrompt({
  name: 'extractKnowledgePrompt',
  input: { schema: ExtractKnowledgeInputSchema },
  output: { schema: ExtractKnowledgeOutputSchema },
  prompt: `Bạn là một chuyên gia giáo dục AI chuyên trích xuất kiến thức có cấu trúc từ tài liệu thô.
Hãy đọc nội dung dưới đây và trích xuất các Đơn vị kiến thức (Knowledge Units) bao gồm: khái niệm, định nghĩa, ví dụ, công thức, bài tập, kỹ năng, sự thật và quy tắc.

Môn học: {{{subject}}}
Khối lớp: {{{grade}}}

Nội dung tài liệu:
{{#each segments}}
- {{{content}}}
{{/each}}

Yêu cầu:
1. Phân loại chính xác từng đơn vị kiến thức.
2. Với bài tập (exercise), hãy trích xuất cả đề bài và đáp án nếu có.
3. Đánh giá độ khó phù hợp với khối lớp {{{grade}}}.
4. Trích xuất nội dung nguyên bản nhất có thể, không tự ý sáng tạo thêm nếu không có trong tài liệu.
`,
});

const extractKnowledgeFlow = ai.defineFlow(
  {
    name: 'extractKnowledgeFlow',
    inputSchema: ExtractKnowledgeInputSchema,
    outputSchema: ExtractKnowledgeOutputSchema,
  },
  async (input) => {
    const { output } = await extractPrompt(input, { model: 'googleai/gemini-1.5-pro' });
    if (!output) {
      throw new Error('AI failed to extract knowledge units.');
    }
    return output;
  }
);
