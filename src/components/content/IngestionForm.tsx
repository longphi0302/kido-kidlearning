
"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Link2, FileText, Youtube, Image as ImageIcon, Upload, Loader2, CheckCircle2, AlertTriangle, GraduationCap } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { extractKnowledge } from '@/ai/flows/extract-knowledge-flow'
import { Progress } from '@/components/ui/progress'

export function IngestionForm() {
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [success, setSuccess] = useState(false)
  const [extractedCount, setExtractedCount] = useState(0)

  const handleIngest = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setProgress(10)

    try {
      // Giả lập Tầng 1: Đọc & Chuẩn hóa (Ingestion)
      setProgress(30)
      const mockRawContent = {
        subject: "Toán học",
        grade: 4,
        segments: [
          { content: "Phân số là cách biểu diễn một phần của một tổng thể. Mẫu số cho biết đơn vị được chia thành bao nhiêu phần bằng nhau. Tử số cho biết đã lấy bao nhiêu phần trong số đó." },
          { content: "Ví dụ: 3/5 có nghĩa là chia đơn vị thành 5 phần bằng nhau, lấy 3 phần." },
          { content: "Bài 1: Tính 1/4 + 2/4. Đáp án: 3/4." }
        ]
      }

      // Tầng 2: Trích xuất kiến thức (Knowledge Extraction)
      setProgress(50)
      const result = await extractKnowledge(mockRawContent)
      
      setExtractedCount(result.knowledgeUnits.length)
      setProgress(100)
      setSuccess(true)
      
      toast({
        title: "Xử lý thành công",
        description: `Đã trích xuất ${result.knowledgeUnits.length} đơn vị kiến thức từ tài liệu.`,
      })
    } catch (error) {
      console.error(error)
      toast({
        variant: "destructive",
        title: "Lỗi xử lý",
        description: "Không thể trích xuất kiến thức từ tài liệu này.",
      })
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <Card className="border-none shadow-xl bg-white max-w-2xl mx-auto text-center p-12 space-y-6 animate-in zoom-in-95 duration-300">
        <div className="flex justify-center">
          <div className="h-24 w-24 rounded-full bg-emerald-100 flex items-center justify-center">
            <CheckCircle2 className="h-14 w-14 text-emerald-500" />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-headline font-bold text-indigo-900">Pipeline Hoàn Tất!</h2>
          <p className="text-slate-500 text-lg">
            Hệ thống đã hoàn thành trích xuất <strong>{extractedCount} đơn vị kiến thức</strong>. 
            Nội dung này hiện đã sẵn sàng để tạo Bài học và Quiz cá nhân hóa.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Button onClick={() => setSuccess(false)} variant="outline" className="rounded-full h-12">Thêm tài liệu mới</Button>
          <Button className="rounded-full h-12 bg-indigo-600 shadow-lg shadow-indigo-100 font-bold">Xem Knowledge Base</Button>
        </div>
      </Card>
    )
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-100">
          <GraduationCap className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-headline font-bold text-indigo-900">Cổng Nhập Liệu Thông Minh</h1>
          <p className="text-slate-500">Tầng 1 & 2: Biến dữ liệu thô thành kiến thức có cấu trúc.</p>
        </div>
      </div>

      {loading && (
        <Card className="border-none shadow-sm bg-indigo-50 p-6 animate-pulse">
          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm font-bold text-indigo-600">
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> 
                {progress < 50 ? "Đang chuẩn hóa nội dung (Tầng 1)..." : "AI đang trích xuất kiến thức (Tầng 2)..."}
              </span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2 bg-indigo-100" />
          </div>
        </Card>
      )}

      <Tabs defaultValue="url" className="w-full">
        <TabsList className="grid w-full grid-cols-5 h-16 p-1 bg-white shadow-sm rounded-2xl mb-8 border border-slate-100">
          <TabsTrigger value="url" className="rounded-xl data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
            <Link2 className="h-4 w-4 mr-2" /> Website
          </TabsTrigger>
          <TabsTrigger value="pdf" className="rounded-xl data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
            <FileText className="h-4 w-4 mr-2" /> PDF/Word
          </TabsTrigger>
          <TabsTrigger value="youtube" className="rounded-xl data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
            <Youtube className="h-4 w-4 mr-2" /> Video
          </TabsTrigger>
          <TabsTrigger value="image" className="rounded-xl data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
            <ImageIcon className="h-4 w-4 mr-2" /> Ảnh chụp
          </TabsTrigger>
          <TabsTrigger value="sgk" className="rounded-xl data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
            <GraduationCap className="h-4 w-4 mr-2" /> SGK
          </TabsTrigger>
        </TabsList>

        <form onSubmit={handleIngest}>
          <TabsContent value="url">
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-xl">Nhập từ URL (Website)</CardTitle>
                <CardDescription>Hệ thống tự động làm sạch HTML và trích xuất nội dung chính.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="url">Website URL</Label>
                  <Input id="url" placeholder="https://dantri.com.vn/giao-duc/..." className="rounded-xl h-12" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="subject">Môn học</Label>
                    <Input id="subject" placeholder="Toán học" className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="grade">Khối lớp</Label>
                    <Input id="grade" type="number" placeholder="4" className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mode">Chế độ Crawl</Label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <option value="single">Chỉ trang này</option>
                      <option value="domain">Toàn bộ domain</option>
                    </select>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-slate-50/50 p-6 rounded-b-lg">
                <Button className="w-full rounded-full h-14 bg-indigo-600 text-lg font-bold shadow-lg shadow-indigo-100" disabled={loading}>
                  {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Đang xử lý pipeline...</> : "Bắt đầu trích xuất kiến thức"}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="pdf">
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-xl">Tải lên Tài liệu (PDF/DOCX)</CardTitle>
                <CardDescription>Hỗ trợ phân tích cấu trúc Heading để phân đoạn kiến thức.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-3 border-dashed border-indigo-100 rounded-3xl p-16 text-center space-y-4 hover:bg-indigo-50/50 transition-all cursor-pointer group bg-white">
                  <div className="mx-auto h-20 w-20 rounded-2xl bg-indigo-50 flex items-center justify-center group-hover:scale-110 group-hover:bg-indigo-100 transition-all">
                    <Upload className="h-10 w-10 text-indigo-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-xl text-slate-700">Kéo thả file vào đây</p>
                    <p className="text-slate-400">PDF, DOCX tối đa 50MB</p>
                  </div>
                  <Input type="file" className="hidden" id="file-upload" />
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full rounded-full h-14 bg-indigo-600 text-lg font-bold shadow-lg shadow-indigo-100" disabled={loading}>
                  Bắt đầu phân tích tài liệu
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="image">
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-xl">OCR từ Ảnh chụp</CardTitle>
                <CardDescription>Nhận diện chữ viết tay và công thức toán học từ ảnh chụp bài tập.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-8 bg-amber-50 border border-amber-200 rounded-2xl flex gap-4">
                  <AlertTriangle className="h-6 w-6 text-amber-600 shrink-0" />
                  <p className="text-sm text-amber-800">
                    <strong>Lưu ý:</strong> Với ảnh chụp, hệ thống sẽ cho phép bạn xem và sửa văn bản sau khi OCR trước khi đưa vào Tầng trích xuất kiến thức.
                  </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[1,2,3].map(i => (
                    <div key={i} className="aspect-square rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center bg-slate-50 hover:bg-white transition-colors cursor-pointer">
                      <Plus className="h-8 w-8 text-slate-300" />
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full rounded-full h-14 bg-indigo-600 text-lg font-bold shadow-lg shadow-indigo-100" disabled={loading}>
                  Chạy OCR & Trích xuất
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          
          <TabsContent value="youtube">
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-xl">Video Bài giảng (YouTube)</CardTitle>
                <CardDescription>Lấy phụ đề và chuyển đổi giọng nói thành văn bản để trích xuất kiến thức.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="youtube">YouTube URL</Label>
                  <Input id="youtube" placeholder="https://youtube.com/watch?v=..." className="rounded-xl h-12" />
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full rounded-full h-14 bg-indigo-600 text-lg font-bold shadow-lg shadow-indigo-100" disabled={loading}>
                  Lấy lời thoại & Phân tích
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </form>
      </Tabs>
    </div>
  )
}

function Plus({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  )
}
