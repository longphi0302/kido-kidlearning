
"use client"

import React, { useState, useEffect, Suspense } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Link2, FileText, Youtube, Image as ImageIcon, Upload, Loader2, CheckCircle2, GraduationCap, AlertCircle, FileType, Book, HelpCircle, Globe, Search } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { extractKnowledge } from '@/ai/flows/extract-knowledge-flow'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { useSearchParams } from 'next/navigation'

function IngestionFormContent() {
  const searchParams = useSearchParams()
  const initialUrl = searchParams.get('url') || ''

  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState<string>('')
  const [success, setSuccess] = useState(false)
  const [extractedUnits, setExtractedUnits] = useState<any[]>([])
  const [ocrReview, setOcrReview] = useState<{ original: string, text: string } | null>(null)
  const [url, setUrl] = useState(initialUrl)

  const subjects = ["Toán học", "Tiếng Việt", "Tiếng Anh", "Khoa học", "Lịch sử & Địa lý"]
  const grades = [1, 2, 3, 4, 5, 6, 7, 8, 9]

  const simulateIngestion = async (type: string, data: any) => {
    setLoading(true)
    setProgress(0)
    setCurrentStep(`⏳ Tầng 1: Đang khởi tạo xử lý ${type}...`)
    
    await new Promise(r => setTimeout(r, 1000))
    setProgress(20)
    setCurrentStep("🔄 Tầng 1: Đang đọc và làm sạch nội dung...")
    
    await new Promise(r => setTimeout(r, 1500))
    setProgress(50)
    setCurrentStep("📏 Tầng 1: Đang phân đoạn văn bản (tối đa 1500 ký tự)...")
    
    await new Promise(r => setTimeout(r, 1000))
    setProgress(70)
    setCurrentStep("✅ Tầng 1: Đã lưu vào Raw Content Store. Bắt đầu Tầng 2...")

    try {
      const mockRawText = data.text || `Nội dung từ ${type}: Phân số là cách biểu diễn một phần của một đơn vị. Tử số cho biết số phần lấy ra, mẫu số cho biết đơn vị chia làm bao nhiêu phần. Ví dụ: 3/4 là lấy 3 phần từ 4 phần bằng nhau.`
      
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
        description: "Không thể trích xuất kiến thức từ nội dung này.",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleUrlIngest = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    simulateIngestion("URL", Object.fromEntries(formData))
  }

  if (success) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <Card className="border-none shadow-xl bg-white text-center p-8 space-y-6 rounded-[32px]">
          <div className="flex justify-center">
            <div className="h-20 w-20 rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle2 className="h-12 w-12 text-emerald-500" />
            </div>
          </div>
          <h2 className="text-3xl font-headline font-bold text-indigo-900">Pipeline Hoàn Tất!</h2>
          <p className="text-slate-500">Tài liệu đã được chuẩn hóa (Tầng 1) và trích xuất tri thức (Tầng 2)</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {extractedUnits.map((unit, i) => (
              <Card key={i} className="p-4 border-indigo-50 bg-indigo-50/30 hover:bg-indigo-50 transition-colors rounded-2xl">
                <div className="flex justify-between items-start mb-2">
                  <Badge className="bg-indigo-600 text-white border-none uppercase text-[10px]">
                    {unit.type}
                  </Badge>
                  <span className="text-[10px] font-bold text-slate-400">Tin cậy: {Math.round(unit.confidence * 100)}%</span>
                </div>
                <h4 className="font-bold text-slate-800 line-clamp-1">{unit.name}</h4>
                <p className="text-xs text-slate-500 mt-1 line-clamp-3 leading-relaxed">{unit.content}</p>
              </Card>
            ))}
          </div>
          <div className="pt-4 flex gap-4 justify-center">
            <Button onClick={() => setSuccess(false)} variant="outline" className="rounded-full px-8">Nhập thêm</Button>
            <Button className="rounded-full px-8 bg-indigo-600">Xem Kho Tri Thức</Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-100">
          <Globe className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-headline font-bold text-indigo-900">Content Ingestion Platform</h1>
          <p className="text-slate-500">Tầng 1: Chuẩn hóa mọi nguồn dữ liệu thành tri thức số</p>
        </div>
      </div>

      {loading && (
        <Card className="border-none shadow-sm bg-indigo-50 p-6 space-y-4 animate-in fade-in slide-in-from-top-4 rounded-2xl">
          <div className="flex justify-between text-sm font-bold text-indigo-600">
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              {currentStep}
            </span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-indigo-100" />
        </Card>
      )}

      <Tabs defaultValue="url" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7 h-auto bg-white p-1 rounded-2xl border border-slate-100 shadow-sm overflow-x-auto">
          <TabsTrigger value="url" className="rounded-xl py-3"><Globe className="h-4 w-4 mr-2" /> URL</TabsTrigger>
          <TabsTrigger value="pdf" className="rounded-xl py-3"><FileText className="h-4 w-4 mr-2" /> PDF</TabsTrigger>
          <TabsTrigger value="youtube" className="rounded-xl py-3"><Youtube className="h-4 w-4 mr-2" /> Video</TabsTrigger>
          <TabsTrigger value="image" className="rounded-xl py-3"><ImageIcon className="h-4 w-4 mr-2" /> OCR</TabsTrigger>
          <TabsTrigger value="docx" className="rounded-xl py-3"><FileType className="h-4 w-4 mr-2" /> Word</TabsTrigger>
          <TabsTrigger value="sgk" className="rounded-xl py-3"><Book className="h-4 w-4 mr-2" /> SGK</TabsTrigger>
          <TabsTrigger value="homework" className="rounded-xl py-3"><HelpCircle className="h-4 w-4 mr-2" /> BT</TabsTrigger>
        </TabsList>

        <div className="mt-6">
          <Card className="border-none shadow-xl bg-white overflow-hidden rounded-[32px]">
            <form onSubmit={handleUrlIngest}>
              <CardHeader className="border-b bg-slate-50/50 p-8">
                <CardTitle className="text-xl font-headline flex items-center gap-2">
                  <Search className="h-5 w-5 text-indigo-600" /> Cấu hình nguồn dữ liệu
                </CardTitle>
                <CardDescription>Cung cấp các thông tin cơ bản để AI chuẩn hóa tài liệu chính xác hơn.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-slate-700 font-bold">Môn học</Label>
                    <Select name="subject" defaultValue="Toán học">
                      <SelectTrigger className="rounded-xl h-12 bg-slate-50 border-none">
                        <SelectValue placeholder="Chọn môn học" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-slate-700 font-bold">Khối lớp</Label>
                    <Select name="grade" defaultValue="4">
                      <SelectTrigger className="rounded-xl h-12 bg-slate-50 border-none">
                        <SelectValue placeholder="Chọn lớp" />
                      </SelectTrigger>
                      <SelectContent>
                        {grades.map(g => <SelectItem key={g} value={g.toString()}>Lớp {g}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="h-px bg-slate-100 w-full" />

                <TabsContent value="url" className="mt-0 space-y-6">
                  <div className="space-y-3">
                    <Label className="text-slate-700 font-bold">Địa chỉ Website (URL)</Label>
                    <div className="relative">
                       <Globe className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                       <Input 
                        name="url" 
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://baigiang.edu.vn/bai-hoc-phan-so" 
                        className="rounded-xl h-12 pl-12 bg-slate-50 border-none" 
                        required 
                       />
                    </div>
                  </div>
                  <div className="flex gap-6 p-4 bg-indigo-50/50 rounded-2xl">
                    <Label className="flex items-center gap-3 cursor-pointer">
                      <input type="radio" name="crawl_mode" value="single" defaultChecked className="h-4 w-4 accent-indigo-600" /> 
                      <span className="text-sm font-medium text-slate-700">Chỉ Crawl trang này (Single Page)</span>
                    </Label>
                    <Label className="flex items-center gap-3 cursor-pointer">
                      <input type="radio" name="crawl_mode" value="domain" className="h-4 w-4 accent-indigo-600" /> 
                      <span className="text-sm font-medium text-slate-700">Crawl toàn bộ tên miền (Full Domain)</span>
                    </Label>
                  </div>
                </TabsContent>

                <TabsContent value="pdf" className="mt-0">
                  <div className="border-2 border-dashed border-indigo-100 rounded-3xl p-12 text-center space-y-4 bg-indigo-50/20 hover:bg-indigo-50/40 transition-colors cursor-pointer group">
                    <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm group-hover:scale-110 transition-transform">
                      <Upload className="h-8 w-8 text-indigo-500" />
                    </div>
                    <div>
                      <p className="font-bold text-indigo-900">Kéo thả file PDF vào đây</p>
                      <p className="text-sm text-slate-500">Hỗ trợ file lên đến 50MB, tối đa 500 trang</p>
                    </div>
                    <Button type="button" variant="outline" className="rounded-full">Chọn file</Button>
                  </div>
                </TabsContent>

                <TabsContent value="youtube" className="mt-0 space-y-4">
                  <div className="space-y-3">
                    <Label className="text-slate-700 font-bold">Link Video YouTube</Label>
                    <Input name="youtube_url" placeholder="https://youtube.com/watch?v=..." className="rounded-xl h-12 bg-slate-50 border-none" />
                  </div>
                  <Alert className="bg-blue-50 border-blue-100 rounded-2xl">
                    <AlertCircle className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-700">
                      Hệ thống sẽ tự động lấy phụ đề hoặc sử dụng Speech-to-Text để trích xuất lời thoại làm dữ liệu thô.
                    </AlertDescription>
                  </Alert>
                </TabsContent>
                
                {/* Other tabs follow similar structure... */}
              </CardContent>
              <CardFooter className="bg-slate-50 p-8 border-t flex justify-between items-center">
                <p className="text-xs text-slate-400 font-medium">Tự động chuẩn hóa & Phân đoạn ở Tầng 1 sau khi gửi</p>
                <Button className="rounded-full h-14 px-12 bg-indigo-600 shadow-xl shadow-indigo-100 font-bold text-lg hover:scale-105 transition-all" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-5 w-5 animate-spin" /> Đang chuẩn hóa Tầng 1...
                    </span>
                  ) : "Bắt đầu Pipeline Ingestion"}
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
    <Suspense fallback={<div className="p-20 text-center"><Loader2 className="h-8 w-8 animate-spin mx-auto text-indigo-600" /></div>}>
      <IngestionFormContent />
    </Suspense>
  )
}
