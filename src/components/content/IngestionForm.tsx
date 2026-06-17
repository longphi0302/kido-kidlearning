
"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Link2, FileText, Youtube, Image as ImageIcon, Upload, Loader2, CheckCircle2, GraduationCap } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { extractKnowledge } from '@/ai/flows/extract-knowledge-flow'
import { Progress } from '@/components/ui/progress'

export function IngestionForm() {
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [success, setSuccess] = useState(false)
  const [extractedUnits, setExtractedUnits] = useState<any[]>([])

  const handleIngest = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setProgress(10)

    try {
      // TẦNG 1: Ingestion & Standardization (Simulated)
      setProgress(30)
      const mockRawText = `Phân số là cách biểu diễn một phần của một đơn vị. Tử số cho biết số phần lấy ra, mẫu số cho biết đơn vị chia làm bao nhiêu phần. Ví dụ: 3/4 là lấy 3 phần từ 4 phần bằng nhau. Bài tập: Tính 1/2 + 1/2.`
      
      // TẦNG 2: Knowledge Extraction
      setProgress(50)
      const result = await extractKnowledge({
        text: mockRawText,
        subject: "Toán học",
        grade: 4
      })
      
      setExtractedUnits(result.units)
      setProgress(100)
      setSuccess(true)
      
      toast({
        title: "Pipeline Hoàn Tất",
        description: `Đã trích xuất thành công ${result.units.length} đơn vị kiến thức.`,
      })
    } catch (error) {
      console.error(error)
      toast({
        variant: "destructive",
        title: "Lỗi Pipeline",
        description: "Không thể xử lý tài liệu này.",
      })
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <Card className="border-none shadow-xl bg-white text-center p-8 space-y-6">
          <div className="flex justify-center">
            <div className="h-20 w-20 rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle2 className="h-12 w-12 text-emerald-500" />
            </div>
          </div>
          <h2 className="text-3xl font-headline font-bold text-indigo-900">Trích xuất thành công!</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {extractedUnits.map((unit, i) => (
              <Card key={i} className="p-4 border-indigo-50 bg-indigo-50/30">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold uppercase px-2 py-1 bg-indigo-100 text-indigo-600 rounded">
                    {unit.type}
                  </span>
                  <span className="text-[10px] text-slate-400">Độ tin cậy: {Math.round(unit.confidence * 100)}%</span>
                </div>
                <h4 className="font-bold text-slate-800">{unit.name}</h4>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{unit.content}</p>
              </Card>
            ))}
          </div>
          <Button onClick={() => setSuccess(false)} className="rounded-full px-8 bg-indigo-600">Thêm tài liệu khác</Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg">
          <GraduationCap className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-headline font-bold text-indigo-900">Knowledge Pipeline</h1>
          <p className="text-slate-500">Tầng 1 (Ingestion) & Tầng 2 (AI Extraction)</p>
        </div>
      </div>

      {loading && (
        <Card className="border-none shadow-sm bg-indigo-50 p-6 space-y-4">
          <div className="flex justify-between text-sm font-bold text-indigo-600">
            <span>{progress < 50 ? "Đang chuẩn hóa (Tầng 1)..." : "AI đang trích xuất (Tầng 2)..."}</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-indigo-100" />
        </Card>
      )}

      <Tabs defaultValue="url" className="w-full">
        <TabsList className="grid w-full grid-cols-4 h-14 bg-white rounded-2xl border border-slate-100">
          <TabsTrigger value="url" className="rounded-xl"><Link2 className="h-4 w-4 mr-2" /> URL</TabsTrigger>
          <TabsTrigger value="pdf" className="rounded-xl"><FileText className="h-4 w-4 mr-2" /> PDF</TabsTrigger>
          <TabsTrigger value="youtube" className="rounded-xl"><Youtube className="h-4 w-4 mr-2" /> Video</TabsTrigger>
          <TabsTrigger value="image" className="rounded-xl"><ImageIcon className="h-4 w-4 mr-2" /> OCR</TabsTrigger>
        </TabsList>

        <form onSubmit={handleIngest} className="mt-6">
          <TabsContent value="url">
            <Card className="border-none shadow-lg p-6 space-y-4">
              <div className="space-y-2">
                <Label>Website URL</Label>
                <Input placeholder="https://..." className="rounded-xl h-12" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Môn học</Label>
                  <Input placeholder="Toán học" className="rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label>Khối lớp</Label>
                  <Input type="number" placeholder="4" className="rounded-xl" />
                </div>
              </div>
              <Button className="w-full rounded-full h-14 bg-indigo-600 font-bold" disabled={loading}>
                {loading ? "Đang xử lý..." : "Bắt đầu trích xuất tri thức"}
              </Button>
            </Card>
          </TabsContent>
          <TabsContent value="pdf">
             <Card className="border-none shadow-lg p-12 text-center space-y-4 border-2 border-dashed border-indigo-100">
                <Upload className="mx-auto h-12 w-12 text-indigo-400" />
                <p className="font-bold">Kéo thả file PDF vào đây</p>
                <Button variant="outline" className="rounded-full">Chọn file từ máy tính</Button>
             </Card>
          </TabsContent>
        </form>
      </Tabs>
    </div>
  )
}
