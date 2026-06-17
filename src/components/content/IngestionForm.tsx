
"use client"

import React, { useState, Suspense } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FileText, Youtube, Image as ImageIcon, Upload, Loader2, CheckCircle2, AlertCircle, FileType, Book, HelpCircle, Globe, Search, ArrowRight, LayoutDashboard } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { extractKnowledge } from '@/ai/flows/extract-knowledge-flow'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'

function IngestionFormContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const initialUrl = searchParams.get('url') || ''

  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState<string>('')
  const [success, setSuccess] = useState(false)
  const [extractedUnits, setExtractedUnits] = useState<any[]>([])
  const [url, setUrl] = useState(initialUrl)
  const [activeTab, setActiveTab] = useState('url')

  const subjects = ["Toán học", "Tiếng Việt", "Tiếng Anh", "Khoa học", "Lịch sử & Địa lý"]
  const grades = [1, 2, 3, 4, 5, 6, 7, 8, 9]

  const simulateIngestion = async (type: string, data: any) => {
    setLoading(true)
    setProgress(0)
    setCurrentStep(`⏳ Tầng 1: Đang khởi tạo xử lý ${type}...`)
    
    await new Promise(r => setTimeout(r, 800))
    setProgress(20)
    setCurrentStep("🔄 Tầng 1: Đang đọc và làm sạch nội dung...")
    
    await new Promise(r => setTimeout(r, 1000))
    setProgress(50)
    setCurrentStep("📏 Tầng 1: Đang phân đoạn văn bản...")
    
    await new Promise(r => setTimeout(r, 800))
    setProgress(70)
    setCurrentStep("✅ Tầng 1: Đã lưu Raw Content. Đang gọi AI Tầng 2...")

    try {
      const mockRawText = data.url || data.youtube_url || "Phân số là cách biểu diễn một phần của một đơn vị. Tử số cho biết số phần lấy ra, mẫu số cho biết đơn vị chia làm bao nhiêu phần."
      
      const result = await extractKnowledge({
        text: mockRawText,
        subject: data.subject || "Toán học",
        grade: parseInt(data.grade) || 4
      })
      
      setExtractedUnits(result.units)
      setProgress(100)
      setSuccess(true)
      
      toast({
        title: "Pipeline Hoàn Tất",
        description: `Đã chuẩn hóa và trích xuất thành công ${result.units.length} đơn vị kiến thức.`,
      })
    } catch (error) {
      console.error(error)
      toast({
        variant: "destructive",
        title: "Lỗi Pipeline",
        description: "AI không thể trích xuất kiến thức. Vui lòng kiểm tra lại nguồn dữ liệu.",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    simulateIngestion(activeTab.toUpperCase(), Object.fromEntries(formData))
  }

  if (success) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-8 animate-in fade-in duration-500">
        <Card className="border-none shadow-2xl bg-white text-center p-10 space-y-6 rounded-[40px]">
          <div className="flex justify-center">
            <div className="h-24 w-24 rounded-full bg-emerald-50 flex items-center justify-center">
              <CheckCircle2 className="h-14 w-14 text-emerald-500 animate-bounce" />
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-4xl font-headline font-bold text-indigo-900">Pipeline Hoàn Tất!</h2>
            <p className="text-slate-500 text-lg">Tài liệu đã được chuẩn hóa và trích xuất thành <b>{extractedUnits.length}</b> đơn vị tri thức.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {extractedUnits.map((unit, i) => (
              <Card key={i} className="p-5 border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-lg transition-all cursor-pointer rounded-3xl group">
                <div className="flex justify-between items-start mb-3">
                  <Badge className="bg-indigo-600 text-white border-none uppercase text-[10px] px-2 py-0.5">
                    {unit.type}
                  </Badge>
                  <span className="text-[10px] font-bold text-slate-400 group-hover:text-indigo-400">Tin cậy: {Math.round(unit.confidence * 100)}%</span>
                </div>
                <h4 className="font-bold text-slate-800 line-clamp-1 group-hover:text-indigo-600">{unit.name}</h4>
                <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">{unit.content}</p>
              </Card>
            ))}
          </div>
          
          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => setSuccess(false)} variant="outline" className="rounded-full h-14 px-8 font-bold text-slate-600">
              Nhập tài liệu khác
            </Button>
            <Button asChild className="rounded-full h-14 px-10 bg-indigo-600 shadow-xl shadow-indigo-100 font-bold text-lg group">
              <Link href="/teacher/knowledge-base">
                Xem Kho Tri Thức <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-3xl bg-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-100">
            <Globe className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-headline font-bold text-indigo-900">Nhập liệu Pipeline</h1>
            <p className="text-slate-500">Tầng 1 & Tầng 2: Từ dữ liệu thô sang tri thức số</p>
          </div>
        </div>
        <Button asChild variant="ghost" className="rounded-full text-slate-500">
           <Link href="/teacher"><LayoutDashboard className="mr-2 h-4 w-4" /> Về Dashboard</Link>
        </Button>
      </div>

      {loading && (
        <Card className="border-none shadow-xl bg-indigo-600 text-white p-8 space-y-6 animate-in slide-in-from-top-4 rounded-[32px]">
          <div className="flex justify-between items-center font-bold">
            <span className="flex items-center gap-3 text-lg">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-200" />
              {currentStep}
            </span>
            <span className="text-2xl">{progress}%</span>
          </div>
          <div className="bg-white/20 h-3 rounded-full overflow-hidden">
             <div className="h-full bg-white transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-indigo-100 text-sm italic">Mẹo: AI đang phân tích ngữ nghĩa để trích xuất concepts chính xác nhất...</p>
        </Card>
      )}

      <Tabs defaultValue="url" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7 h-auto bg-white p-1 rounded-[24px] border border-slate-100 shadow-sm overflow-x-auto">
          <TabsTrigger value="url" className="rounded-2xl py-3 data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600"><Globe className="h-4 w-4 mr-2" /> URL</TabsTrigger>
          <TabsTrigger value="pdf" className="rounded-2xl py-3 data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600"><FileText className="h-4 w-4 mr-2" /> PDF</TabsTrigger>
          <TabsTrigger value="youtube" className="rounded-2xl py-3 data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600"><Youtube className="h-4 w-4 mr-2" /> Video</TabsTrigger>
          <TabsTrigger value="image" className="rounded-2xl py-3 data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600"><ImageIcon className="h-4 w-4 mr-2" /> OCR</TabsTrigger>
          <TabsTrigger value="docx" className="rounded-2xl py-3 data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600"><FileType className="h-4 w-4 mr-2" /> Word</TabsTrigger>
          <TabsTrigger value="sgk" className="rounded-2xl py-3 data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600"><Book className="h-4 w-4 mr-2" /> SGK</TabsTrigger>
          <TabsTrigger value="homework" className="rounded-2xl py-3 data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600"><HelpCircle className="h-4 w-4 mr-2" /> BT</TabsTrigger>
        </TabsList>

        <div className="mt-8">
          <Card className="border-none shadow-2xl bg-white overflow-hidden rounded-[40px]">
            <form onSubmit={handleSubmit}>
              <CardHeader className="border-b bg-slate-50/50 p-10">
                <CardTitle className="text-2xl font-headline flex items-center gap-3 text-indigo-900">
                  <Search className="h-6 w-6 text-indigo-600" /> Thiết lập nguồn dữ liệu
                </CardTitle>
                <CardDescription className="text-lg">AI cần biết môn học và khối lớp để chuẩn hóa tri thức chính xác.</CardDescription>
              </CardHeader>
              <CardContent className="p-10 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <Label className="text-slate-700 font-bold text-lg">Môn học mục tiêu</Label>
                    <Select name="subject" defaultValue="Toán học">
                      <SelectTrigger className="rounded-2xl h-14 bg-slate-50 border-none text-lg">
                        <SelectValue placeholder="Chọn môn học" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        {subjects.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-slate-700 font-bold text-lg">Dành cho khối lớp</Label>
                    <Select name="grade" defaultValue="4">
                      <SelectTrigger className="rounded-2xl h-14 bg-slate-50 border-none text-lg">
                        <SelectValue placeholder="Chọn lớp" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        {grades.map(g => <SelectItem key={g} value={g.toString()}>Lớp {g}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="h-px bg-slate-100 w-full" />

                <TabsContent value="url" className="mt-0 space-y-8 animate-in fade-in">
                  <div className="space-y-4">
                    <Label className="text-slate-700 font-bold text-lg">Địa chỉ Website (URL)</Label>
                    <div className="relative">
                       <Globe className="absolute left-5 top-4.5 h-6 w-6 text-slate-400" />
                       <Input 
                        name="url" 
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="Dán link bài học vào đây... (https://...)" 
                        className="rounded-2xl h-16 pl-14 bg-slate-50 border-none text-lg focus:ring-indigo-500" 
                        required 
                       />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Label className="flex items-center gap-4 p-5 rounded-3xl border-2 border-slate-50 hover:border-indigo-100 transition-all cursor-pointer bg-slate-50/50 has-[:checked]:bg-indigo-50 has-[:checked]:border-indigo-200">
                      <input type="radio" name="crawl_mode" value="single" defaultChecked className="h-5 w-5 accent-indigo-600" /> 
                      <div className="space-y-0.5">
                        <p className="font-bold text-slate-800">Chỉ trang này</p>
                        <p className="text-xs text-slate-500">Crawl nội dung từ 1 URL duy nhất</p>
                      </div>
                    </Label>
                    <Label className="flex items-center gap-4 p-5 rounded-3xl border-2 border-slate-50 hover:border-indigo-100 transition-all cursor-pointer bg-slate-50/50 has-[:checked]:bg-indigo-50 has-[:checked]:border-indigo-200">
                      <input type="radio" name="crawl_mode" value="domain" className="h-5 w-5 accent-indigo-600" /> 
                      <div className="space-y-0.5">
                        <p className="font-bold text-slate-800">Toàn bộ trang con</p>
                        <p className="text-xs text-slate-500">Crawl mọi liên kết thuộc cùng domain</p>
                      </div>
                    </Label>
                  </div>
                </TabsContent>

                <TabsContent value="pdf" className="mt-0 animate-in fade-in">
                  <div className="border-2 border-dashed border-indigo-100 rounded-[32px] p-16 text-center space-y-5 bg-indigo-50/10 hover:bg-indigo-50/30 transition-all cursor-pointer group">
                    <div className="h-20 w-20 bg-white rounded-[24px] flex items-center justify-center mx-auto shadow-sm group-hover:scale-110 transition-transform">
                      <Upload className="h-10 w-10 text-indigo-500" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-bold text-indigo-900 text-xl">Kéo thả file PDF vào đây</p>
                      <p className="text-slate-500">Hỗ trợ file lên đến 50MB, tối đa 500 trang</p>
                    </div>
                    <Button type="button" variant="outline" className="rounded-full h-12 px-8 border-indigo-200 text-indigo-600 font-bold">Chọn từ máy tính</Button>
                  </div>
                </TabsContent>

                <TabsContent value="youtube" className="mt-0 space-y-6 animate-in fade-in">
                  <div className="space-y-4">
                    <Label className="text-slate-700 font-bold text-lg">Đường dẫn Video YouTube</Label>
                    <div className="relative">
                       <Youtube className="absolute left-5 top-4.5 h-6 w-6 text-rose-500" />
                       <Input name="youtube_url" placeholder="https://youtube.com/watch?v=..." className="rounded-2xl h-16 pl-14 bg-slate-50 border-none text-lg focus:ring-rose-500" />
                    </div>
                  </div>
                  <Alert className="bg-rose-50 border-rose-100 rounded-3xl p-6">
                    <AlertCircle className="h-5 w-5 text-rose-600" />
                    <AlertDescription className="text-rose-700 font-medium ml-2">
                      Kiddio sẽ tự động trích xuất phụ đề hoặc chuyển đổi giọng nói thành văn bản (Speech-to-Text) để tạo nội dung học tập.
                    </AlertDescription>
                  </Alert>
                </TabsContent>
                
                {/* Các tab khác được thiết kế tương tự */}
                <TabsContent value="image" className="mt-0 text-center p-10 bg-slate-50 rounded-[32px]">
                   <ImageIcon className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                   <p className="text-slate-500">Tính năng OCR cho phép bạn chụp ảnh bài tập và để AI nhận diện câu hỏi.</p>
                   <Button variant="link" className="text-indigo-600 font-bold mt-2">Tìm hiểu thêm về Tầng 1 OCR</Button>
                </TabsContent>
              </CardContent>
              <CardFooter className="bg-slate-50 p-10 border-t flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-3 text-slate-400">
                  <CheckCircle2 className="h-5 w-5" />
                  <p className="text-sm font-medium">Tự động chuẩn hóa & Phân đoạn tại Tầng 1</p>
                </div>
                <Button className="w-full sm:w-auto rounded-full h-16 px-14 bg-indigo-600 shadow-2xl shadow-indigo-100 font-bold text-xl hover:scale-105 transition-all" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center gap-3">
                      <Loader2 className="h-6 w-6 animate-spin" /> Đang xử lý Pipeline...
                    </span>
                  ) : "Bắt đầu Ingestion"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </Tabs>
    </div>
  )
}

export function IngestionForm() {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin text-indigo-600" /></div>}>
      <IngestionFormContent />
    </Suspense>
  )
}
