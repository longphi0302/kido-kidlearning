'use server';

/**
 * @fileOverview TẦNG 3 — KNOWLEDGE GRAPH ANALYZER
 * 
 * Flow này so sánh các đơn vị kiến thức và xác định mối quan hệ giữa chúng (prerequisite, part_of, etc.)
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RelationOutputSchema = z.object({
  from_id: z.string(),
  to_id: z.string(),
  relation_type: z.enum(['prerequisite', 'part_of', 'related_to', 'leads_to', 'example_of']),
  explanation: z.string().describe('Lý do AI xác định mối quan hệ này.'),
  confidence: z.number().min(0).max(1),
});

const AnalyzeRelationsInputSchema = z.object({
  newUnit: z.any().describe('Đơn vị kiến thức mới thêm vào.'),
  existingUnits: z.array(z.any()).describe('Danh sách các đơn vị kiến thức hiện có trong cùng môn học.'),
});

const AnalyzeRelationsOutputSchema = z.object({
  edges: z.array(RelationOutputSchema),
});

export type AnalyzeRelationsInput = z.infer<typeof AnalyzeRelationsInputSchema>;
export type AnalyzeRelationsOutput = z.infer<typeof AnalyzeRelationsOutputSchema>;

const analyzeRelationsPrompt = ai.definePrompt({
  name: 'analyzeRelationsPrompt',
  input: { schema: AnalyzeRelationsInputSchema },
  output: { schema: AnalyzeRelationsOutputSchema },
  prompt: `Bạn là kiến trúc sư tri thức tại Kiddio. Nhiệm vụ của bạn là xây dựng Knowledge Graph bằng cách xác định quan hệ giữa các đơn vị kiến thức.

ĐƠN VỊ MỚI:
Tên: {{{newUnit.name}}}
Nội dung: {{{newUnit.content}}}
Loại: {{{newUnit.type}}}

DANH SÁCH KIẾN THỨC HIỆN CÓ:
{{#each existingUnits}}
- ID: {{id}}, Tên: {{name}}, Loại: {{type}}
{{/each}}

YÊU CẦU:
Xác định các cạnh (edges) kết nối đơn vị mới với các đơn vị cũ dựa trên 5 loại quan hệ:
1. PREREQUISITE (Cần biết trước): Đơn vị cũ là nền tảng để hiểu đơn vị mới.
2. PART_OF (Là một phần của): Đơn vị mới là một thành phần hoặc trường hợp cụ thể của đơn vị cũ.
3. RELATED_TO (Liên quan đến): Hai đơn vị thường xuất hiện cùng nhau nhưng không có quan hệ thứ bậc.
4. LEADS_TO (Dẫn đến): Học xong đơn vị cũ thường học đơn vị mới tiếp theo.
5. EXAMPLE_OF (Ví dụ của): Đơn vị mới là ví dụ minh họa cho khái niệm cũ.

Chỉ trả về các quan hệ có độ tin cậy (confidence) > 0.7.
`,
});

export async function analyzeKnowledgeRelations(input: AnalyzeRelationsInput): Promise<AnalyzeRelationsOutput> {
  const { output } = await analyzeRelationsPrompt(input, { model: 'googleai/gemini-2.5-flash' });
  if (!output) return { edges: [] };
  return output;
}

export const analyzeRelationsFlow = ai.defineFlow(
  {
    name: 'analyzeRelationsFlow',
    inputSchema: AnalyzeRelationsInputSchema,
    outputSchema: AnalyzeRelationsOutputSchema,
  },
  async (input) => {
    return analyzeKnowledgeRelations(input);
  }
);
