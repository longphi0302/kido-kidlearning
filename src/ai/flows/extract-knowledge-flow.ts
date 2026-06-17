'use server';

/**
 * @fileOverview TẦNG 2 — KNOWLEDGE EXTRACTION ENGINE
 * 
 * Flow này nhận nội dung thô và trích xuất các đơn vị kiến thức có cấu trúc.
 * Hỗ trợ 8 loại: concept, definition, example, formula, exercise, skill, fact, rule.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const KnowledgeUnitOutputSchema = z.object({
  type: z.enum(['concept', 'definition', 'example', 'formula', 'exercise', 'skill', 'fact', 'rule']),
  name: z.string().describe('Tên ngắn gọn của đơn vị kiến thức (≤ 100 ký tự).'),
  content: z.string().describe('Nội dung chi tiết của tri thức.'),
  difficulty: z.number().min(1).max(5).describe('Độ khó ước tính (1-5).'),
  grade: z.number().describe('Khối lớp phù hợp.'),
  tags: z.array(z.string()).describe('Các từ khóa liên quan.'),
  confidence: z.number().describe('Mức độ tin cậy của AI (0-1).'),
});

const ExtractKnowledgeInputSchema = z.object({
  text: z.string().describe('Đoạn văn bản (segment) cần phân tích.'),
  contextBefore: z.string().optional().describe('Đoạn văn bản phía trước để lấy ngữ cảnh.'),
  contextAfter: z.string().optional().describe('Đoạn văn bản phía sau để lấy ngữ cảnh.'),
  subject: z.string().describe('Môn học (ví dụ: Toán, Tiếng Việt).'),
  grade: z.number().describe('Khối lớp.'),
  headingText: z.string().optional().describe('Tiêu đề của phần chứa đoạn văn này.'),
});

export type ExtractKnowledgeInput = z.infer<typeof ExtractKnowledgeInputSchema>;

const ExtractKnowledgeOutputSchema = z.object({
  units: z.array(KnowledgeUnitOutputSchema),
});

export type ExtractKnowledgeOutput = z.infer<typeof ExtractKnowledgeOutputSchema>;

const extractPrompt = ai.definePrompt({
  name: 'extractKnowledgePrompt',
  input: { schema: ExtractKnowledgeInputSchema },
  output: { schema: ExtractKnowledgeOutputSchema },
  prompt: `Bạn là chuyên gia giáo dục AI tại Kiddio. Nhiệm vụ của bạn là trích xuất tri thức CÓ CẤU TRÚC từ tài liệu thô.

MÔN HỌC: {{{subject}}}
LỚP: {{{grade}}}
TIÊU ĐỀ MỤC: {{{headingText}}}

NGỮ CẢNH PHÍA TRƯỚC:
{{{contextBefore}}}

ĐOẠN CẦN TRÍCH XUẤT CHÍNH:
{{{text}}}

NGỮ CẢNH PHÍA SAU:
{{{contextAfter}}}

YÊU CẦU:
1. Đọc kỹ đoạn văn và xác định các đơn vị tri thức.
2. Phân loại chính xác vào 8 nhóm:
   - Khái niệm (concept): Định nghĩa một thuật ngữ/chủ đề.
   - Định nghĩa (definition): Giải thích chính xác thuật ngữ chuyên môn.
   - Ví dụ (example): Minh họa cụ thể.
   - Công thức (formula): Quy tắc tính, ký hiệu toán.
   - Bài tập (exercise): Câu hỏi/bài tập cần làm.
   - Kỹ năng (skill): Hành động cụ thể đo lường được.
   - Sự thật (fact): Thông tin cụ thể cần nhớ.
   - Quy tắc (rule): Nguyên tắc áp dụng.
3. Đánh giá độ khó (1-5) dựa trên mặt bằng kiến thức của học sinh lớp {{{grade}}}.
4. Gắn các tags liên quan để phục vụ tìm kiếm.
5. Ngôn ngữ phải phù hợp với học sinh.
`,
});

export async function extractKnowledge(input: ExtractKnowledgeInput): Promise<ExtractKnowledgeOutput> {
  const { output } = await extractPrompt(input, { model: 'googleai/gemini-2.5-flash' });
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
