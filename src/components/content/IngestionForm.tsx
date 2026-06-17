
"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Link2, FileText, Youtube, Image as ImageIcon, Upload, Loader2, CheckCircle2, GraduationCap, AlertCircle, FileType, Book, HelpCircle } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { extractKnowledge } from '@/ai/flows/extract-knowledge-flow'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

export function IngestionForm() {
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState<string>('')
  const [success, setSuccess] = useState(false)
  const [extractedUnits, setExtractedUnits] = useState<any[]>([])
  const [ocrReview, setOcrReview] = useState<{ original: string, text: string } | null>(null)

  const subjects = ["Toán học", "Tiếng Việt", "Tiếng Anh", "Khoa học", "Lịch sử & Địa lý"]
  const grades = [1, 2, 3, 4, 5, 6, 7, 8, 9]

  const simulateIngestion = async (type: string, data: any) => {
    setLoading(true)
    setProgress(0)
    setCurrentStep(`⏳ Tầng 1: Đang khởi tạo xử lý ${type}...`)
    
    // Bước 1: Validate & Clean (Tầng 1)
    await new Promise(r => setTimeout(r, 1000))
    setProgress(20)
    setCurrentStep("🔄 Tầng 1: Đang đọc và làm sạch nội dung...")
    
    // Bước 2: Chuẩn hóa & Phân đoạn (Tầng 1)
    await new Promise(r => setTimeout(r, 1500))
    setProgress(50)
    setCurrentStep("📏 Tầng 1: Đang phân đoạn văn bản (tối đa 1500 ký tự)...")
    
    // Lưu vào Raw Content Store (Simulated)
    await new Promise(r => setTimeout(r, 1000))
    setProgress(70)
    setCurrentStep("✅ Tầng 1: Đã lưu vào Raw Content Store. Bắt đầu Tầng 2...")

    try {
      // TẦNG 2: Knowledge Extraction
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

  const handleOcrSim = () => {
    setCurrentStep("🔍 Đang chạy OCR nhận dạng văn bản...")
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setOcrReview({
        original: "https://picsum.photos/seed/ocr1/400/600",
        text: "BÀI 1: TÍNH CHẤT CƠ BẢN CỦA PHÂN SỐ\n1. Nếu nhân cả tử số và mẫu số của một phân số với cùng một số tự nhiên khác 0 thì được một phân số bằng phân số đã cho.\n2. Nếu chia cả tử số và mẫu số của một phân số cho cùng một số tự nhiên là ước chung của chúng thì được một phân số bằng phân số đã cho."
      })
    }, 2000)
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
          <h2 className="text-3xl font-headline font-bold text-indigo-900">Pipeline Hoàn Tất!</h2>
          <p className="text-slate-500">Tài liệu đã được chuẩn hóa (Tầng 1) và trích xuất tri thức (Tầng 2)</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {extractedUnits.map((unit, i) => (
              <Card key={i} className="p-4 border-indigo-50 bg-indigo-50/30 hover:bg-indigo-50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <Badge className="bg-indigo-600 text-white border-none uppercase text-[10px]">
                    {unit.type}
                  </Badge>
                  <span className="text-[10px] font-bold text-slate-400">Tin cậy: {Math.round(unit.confidence * 100)}%</span>
                </div>
                <h4 className="font-bold text-slate-800">{unit.name}</h4>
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

  if (ocrReview) {
    return (
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-headline font-bold text-indigo-900">Xác nhận kết quả OCR (Tầng 1)</h2>
          <div className="flex gap-2">
             <Button variant="outline" onClick={() => setOcrReview(null)}>Hủy</Button>
             <Button className="bg-indigo-600" onClick={() => simulateIngestion("OCR", { text: ocrReview.text })}>
               Xác nhận & Trích xuất KT
             </Button>
          </div>
        </div>
        <Alert className="bg-amber-50 border-amber-200">
          <AlertCircle className="h-4 w-4 text-amber-600" />
          <AlertTitle className="text-amber-800">Cảnh báo OCR</AlertTitle>
          <AlertDescription className="text-amber-700">
            Một số đoạn có độ tin cậy thấp. Vui lòng kiểm tra kỹ trước khi xác nhận.
          </AlertDescription>
        </Alert>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="overflow-hidden">
            <CardHeader className="py-3 bg-slate-50 border-b">
              <CardTitle className="text-sm">Ảnh gốc</CardTitle>
            </CardHeader>
            <div className="p-4 flex justify-center bg-slate-100">
              <img src={ocrReview.original} alt="OCR Source" className="max-h-[500px] object-contain shadow-lg" />
            </div>
          </Card>
          <Card className="flex flex-col">
            <CardHeader className="py-3 bg-slate-50 border-b">
              <CardTitle className="text-sm">Văn bản nhận dạng (Có thể sửa)</CardTitle>
            </CardHeader>
            <textarea 
              className="flex-1 p-6 text-lg leading-relaxed focus:outline-none resize-none bg-white"
              value={ocrReview.text}
              onChange={(e) => setOcrReview({...ocrReview, text: e.target.value})}
            />
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-100">
          <GraduationCap className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-headline font-bold text-indigo-900">Content Ingestion Platform</h1>
          <p className="text-slate-500">Tầng 1: Chuẩn hóa mọi nguồn dữ liệu thành tri thức số</p>
        </div>
      </div>

      {loading && (
        <Card className="border-none shadow-sm bg-indigo-50 p-6 space-y-4 animate-in fade-in slide-in-from-top-4">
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
          <TabsTrigger value="url" className="rounded-xl py-3"><Link2 className="h-4 w-4 mr-2" /> URL</TabsTrigger>
          <TabsTrigger value="pdf" className="rounded-xl py-3"><FileText className="h-4 w-4 mr-2" /> PDF</TabsTrigger>
          <TabsTrigger value="youtube" className="rounded-xl py-3"><Youtube className="h-4 w-4 mr-2" /> Video</TabsTrigger>
          <TabsTrigger value="image" className="rounded-xl py-3"><ImageIcon className="h-4 w-4 mr-2" /> OCR</TabsTrigger>
          <TabsTrigger value="docx" className="rounded-xl py-3"><FileType className="h-4 w-4 mr-2" /> Word</TabsTrigger>
          <TabsTrigger value="sgk" className="rounded-xl py-3"><Book className="h-4 w-4 mr-2" /> SGK</TabsTrigger>
          <TabsTrigger value="homework" className="rounded-xl py-3"><HelpCircle className="h-4 w-4 mr-2" /> BT</TabsTrigger>
        </TabsList>

        <div className="mt-6">
          <Card className="border-none shadow-xl bg-white overflow-hidden">
            <form onSubmit={handleUrlIngest}>
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle className="text-lg font-headline">Thông tin tài liệu</CardTitle>
                <CardDescription>Các thông tin này giúp AI phân loại kiến thức chính xác hơn ở Tầng 2.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Môn học</Label>
                    <Select name="subject" defaultValue="Toán học">
                      <SelectTrigger className="rounded-xl h-12">
                        <SelectValue placeholder="Chọn môn học" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Khối lớp</Label>
                    <Select name="grade" defaultValue="4">
                      <SelectTrigger className="rounded-xl h-12">
                        <SelectValue placeholder="Chọn lớp" />
                      </SelectTrigger>
                      <SelectContent>
                        {grades.map(g => <SelectItem key={g} value={g.toString()}>Lớp {g}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <TabsContent value="url" className="mt-0 space-y-4">
                  <div className="space-y-2">
                    <Label>Địa chỉ Website (URL)</Label>
                    <Input name="url" placeholder="https://baigiang.edu.vn/bai-hoc-phan-so" className="rounded-xl h-12" required />
                  </div>
                  <div className="flex gap-4">
                    <Label className="flex items-center gap-2">
                      <input type="radio" name="crawl_mode" value="single" defaultChecked /> Chỉ trang này
                    </Label>
                    <Label className="flex items-center gap-2">
                      <input type="radio" name="crawl_mode" value="domain" /> Toàn bộ domain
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
                  <div className="space-y-2">
                    <Label>Link Video YouTube</Label>
                    <Input name="youtube_url" placeholder="https://youtube.com/watch?v=..." className="rounded-xl h-12" />
                  </div>
                  <Alert className="bg-blue-50 border-blue-100">
                    <AlertCircle className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-700">
                      Hệ thống sẽ tự động lấy phụ đề hoặc sử dụng Speech-to-Text để trích xuất lời thoại.
                    </AlertDescription>
                  </Alert>
                </TabsContent>

                <TabsContent value="image" className="mt-0">
                  <div 
                    onClick={handleOcrSim}
                    className="border-2 border-dashed border-indigo-100 rounded-3xl p-12 text-center space-y-4 bg-indigo-50/20 hover:bg-indigo-50/40 transition-colors cursor-pointer"
                  >
                    <ImageIcon className="mx-auto h-12 w-12 text-indigo-400" />
                    <p className="font-bold text-indigo-900">Tải lên ảnh chụp tài liệu (OCR)</p>
                    <p className="text-sm text-slate-500">Chụp rõ nét để AI nhận dạng chính xác hơn</p>
                    <Button type="button" variant="outline" className="rounded-full">Chọn ảnh</Button>
                  </div>
                </TabsContent>

                <TabsContent value="sgk" className="mt-0">
                   <div className="space-y-4">
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Bộ sách</Label>
                          <Input placeholder="Kết nối tri thức / Chân trời sáng tạo..." className="rounded-xl" />
                        </div>
                        <div className="space-y-2">
                          <Label>Năm xuất bản</Label>
                          <Input type="number" placeholder="2024" className="rounded-xl" />
                        </div>
                     </div>
                     <div className="border-2 border-dashed border-indigo-100 rounded-3xl p-8 text-center bg-slate-50">
                        <Book className="mx-auto h-10 w-10 text-slate-400 mb-2" />
                        <p className="text-sm">Tải lên file PDF Sách Giáo Khoa</p>
                        <Button type="button" variant="ghost" className="mt-2 text-indigo-600">Chọn file SGK</Button>
                     </div>
                   </div>
                </TabsContent>
              </CardContent>
              <CardFooter className="bg-slate-50 p-8 border-t">
                <Button className="w-full rounded-full h-14 bg-indigo-600 shadow-xl shadow-indigo-100 font-bold text-lg" disabled={loading}>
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
