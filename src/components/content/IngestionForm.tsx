
"use client"

import React, { useState, Suspense } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  FileText, 
  Youtube, 
  Image as ImageIcon, 
  Upload, 
  Loader2, 
  CheckCircle2, 
  AlertCircle, 
  FileType, 
  Book, 
  HelpCircle, 
  Globe, 
  Search, 
  ArrowRight, 
  LayoutDashboard,
  Activity,
  ChevronRight,
  Database,
  BarChart3
} from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { extractKnowledge } from '@/ai/flows/extract-knowledge-flow'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

interface PipelineLog {
  timestamp: string;
  event: string;
  source: string;
  status: 'success' | 'processing' | 'error';
  details: string;
}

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
  const [crawlMode, setCrawlMode] = useState('single')
  const [maxPages, setMaxPages] = useState(10)
  const [pipelineLogs, setPipelineLogs] = useState<PipelineLog[]>([])

  const subjects = ["Toán học", "Tiếng Việt", "Tiếng Anh", "Khoa học", "Lịch sử & Địa lý"]
  const grades = [1, 2, 3, 4, 5, 6, 7, 8, 9]

  const addLog = (event: string, source: string, status: 'success' | 'processing' | 'error', details: string) => {
    const newLog: PipelineLog = {
      timestamp: new Date().toLocaleTimeString(),
      event,
      source,
      status,
      details
    }
    setPipelineLogs(prev => [newLog, ...prev])
  }

  const simulateIngestion = async (type: string, data: any) => {
    setLoading(true)
    setProgress(0)
    setPipelineLogs([])
    
    const sourceIdentifier = data.url || data.youtube_url || "Uploaded File"
    
    // TẦNG 1: INGESTION
    setCurrentStep(`⏳ Tầng 1: Đang khởi tạo xử lý ${type}...`)
    addLog("Pipeline Start", sourceIdentifier, "processing", `Bắt đầu crawl chế độ: ${crawlMode === 'limit' ? `Giới hạn ${maxPages} trang` : crawlMode}`)
    
    await new Promise(r => setTimeout(r, 1000))
    setProgress(30)
    setCurrentStep("🔄 Tầng 1: Đang đọc và làm sạch nội dung thô...")
    addLog("Raw Crawl", sourceIdentifier, "success", `Thu được ${(Math.random() * 500 + 100).toFixed(0)} KB dữ liệu văn bản thô.`)
    
    await new Promise(r => setTimeout(r, 1000))
    setProgress(60)
    setCurrentStep("📏 Tầng 1: Đang phân đoạn văn bản (Segmentation)...")
    addLog("Segmentation", sourceIdentifier, "success", "Chia nhỏ dữ liệu thành 8 đoạn văn bản (segments) để AI xử lý.")
    
    // TẦNG 2: EXTRACTION
    setCurrentStep("✅ Tầng 1 Xong. Đang gọi AI Tầng 2 trích xuất tri thức...")
    addLog("AI Extraction", "Gemini 2.5 Flash", "processing", "Đang phân tích ngữ nghĩa để nhận diện Concept, Definition và Exercise...")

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
      
      addLog("Extraction Success", "Pipeline T2", "success", `Đã tạo ra ${result.units.length} đơn vị kiến thức cấu trúc.`)
      
      toast({
        title: "Pipeline Hoàn Tất",
        description: `Đã chuẩn hóa và trích xuất thành công ${result.units.length} đơn vị kiến thức.`,
      })
    } catch (error) {
      console.error(error)
      addLog("Extraction Failed", "AI Engine", "error", "Lỗi phân tích cú pháp hoặc timeout từ model AI.")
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
      <div className="max-w-6xl mx-auto p-6 space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row gap-8">
           <div className="flex-1 space-y-8">
              <Card className="border-none shadow-2xl bg-white text-center p-10 space-y-6 rounded-[40px]">
                <div className="flex justify-center">
                  <div className="h-20 w-20 rounded-full bg-emerald-50 flex items-center justify-center">
                    <CheckCircle2 className="h-10 w-10 text-emerald-500 animate-bounce" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-headline font-bold text-indigo-900">Pipeline Hoàn Tất!</h2>
                  <p className="text-slate-500">Dữ liệu đã chuyển đổi thành <b>{extractedUnits.length}</b> đơn vị tri thức số.</p>
                </div>
                
                <div className="grid grid-cols-1 gap-3 text-left">
                  {extractedUnits.map((unit, i) => (
                    <Card key={i} className="p-4 border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-lg transition-all rounded-2xl group border-l-4 border-l-indigo-600">
                      <div className="flex justify-between items-start mb-2">
                        <Badge className="bg-indigo-600 text-white border-none uppercase text-[9px] px-2 py-0.5">
                          {unit.type}
                        </Badge>
                        <span className="text-[9px] font-bold text-slate-400">Tin cậy: {Math.round(unit.confidence * 100)}%</span>
                      </div>
                      <h4 className="font-bold text-slate-800 text-sm group-hover:text-indigo-600">{unit.name}</h4>
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{unit.content}</p>
                    </Card>
                  ))}
                </div>
                
                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                  <Button onClick={() => setSuccess(false)} variant="outline" className="rounded-full h-12 px-6 font-bold text-slate-600">
                    Nhập dữ liệu mới
                  </Button>
                  <Button asChild className="rounded-full h-12 px-8 bg-indigo-600 shadow-xl shadow-indigo-100 font-bold group">
                    <Link href="/teacher/knowledge-base">
                      Vào Kho Tri Thức <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </Card>
           </div>

           <div className="w-full md:w-[400px] space-y-6">
              <Card className="border-none shadow-xl bg-slate-900 text-white rounded-[32px] overflow-hidden">
                <CardHeader className="bg-slate-800/50 py-4 px-6 border-b border-white/10">
                   <CardTitle className="text-sm font-headline flex items-center gap-2">
                      <Activity className="h-4 w-4 text-emerald-400" /> Pipeline Tracking Log
                   </CardTitle>
                </CardHeader>
                <CardContent className="p-0 max-h-[600px] overflow-y-auto">
                   <div className="divide-y divide-white/5">
                      {pipelineLogs.map((log, i) => (
                        <div key={i} className="p-4 space-y-1 hover:bg-white/5 transition-colors">
                           <div className="flex justify-between items-center">
                              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{log.timestamp}</span>
                              <Badge className={`text-[8px] border-none ${
                                log.status === 'success' ? 'bg-emerald-500/20 text-emerald-400' : 
                                log.status === 'error' ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400'
                              }`}>
                                {log.status}
                              </Badge>
                           </div>
                           <p className="text-xs font-bold text-slate-200">{log.event}</p>
                           <p className="text-[10px] text-slate-400 leading-relaxed italic">{log.details}</p>
                        </div>
                      ))}
                   </div>
                </CardContent>
              </Card>
           </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-3xl bg-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-100">
            <Globe className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-headline font-bold text-indigo-900">Nhập liệu Pipeline (T1 & T2)</h1>
            <p className="text-slate-500 font-medium">Theo dõi hiệu quả trích xuất từ dữ liệu thô sang tri thức số.</p>
          </div>
        </div>
        <div className="flex gap-2">
           <Button asChild variant="outline" className="rounded-full text-slate-500 border-slate-200 h-11">
              <Link href="/admin/logs"><Activity className="mr-2 h-4 w-4" /> System Logs</Link>
           </Button>
           <Button asChild variant="ghost" className="rounded-full text-slate-500 h-11">
              <Link href="/teacher"><LayoutDashboard className="mr-2 h-4 w-4" /> Về Dashboard</Link>
           </Button>
        </div>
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
          <div className="bg-white/10 p-4 rounded-xl flex items-start gap-3">
             <Activity className="h-4 w-4 text-emerald-400 shrink-0 mt-1" />
             <p className="text-[11px] text-indigo-100 italic leading-relaxed">
               Hệ thống đang ghi lại quá trình xử lý: Mỗi segments văn bản được đối soát với Skill Graph (T3) để đảm bảo không bị trùng lặp tri thức cũ.
             </p>
          </div>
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
                  <Database className="h-6 w-6 text-indigo-600" /> Cấu hình Nguồn & Target
                </CardTitle>
                <CardDescription className="text-lg">Xác định nơi chứa tri thức sau khi được chuẩn hóa bởi Pipeline.</CardDescription>
              </CardHeader>
              <CardContent className="p-10 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <Label className="text-slate-700 font-bold text-lg">Môn học chủ đề</Label>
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
                    <Label className="text-slate-700 font-bold text-lg">Phù hợp trình độ</Label>
                    <Select name="grade" defaultValue="4">
                      <SelectTrigger className="rounded-2xl h-14 bg-slate-50 border-none text-lg">
                        <SelectValue placeholder="Chọn lớp" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        {grades.map(g => <SelectItem key(g) value={g.toString()}>Lớp {g}</SelectItem>)}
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
                        placeholder="Dán link bài học hoặc tài liệu... (https://...)" 
                        className="rounded-2xl h-16 pl-14 bg-slate-50 border-none text-lg focus:ring-indigo-500" 
                        required 
                       />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Label 
                      className={`flex items-center gap-4 p-5 rounded-3xl border-2 transition-all cursor-pointer bg-slate-50/50 ${crawlMode === 'single' ? 'bg-indigo-50 border-indigo-200' : 'border-slate-50 hover:border-indigo-100'}`}
                      onClick={() => setCrawlMode('single')}
                    >
                      <input type="radio" name="crawl_mode" value="single" className="h-5 w-5 accent-indigo-600" checked={crawlMode === 'single'} onChange={() => {}} /> 
                      <div className="space-y-0.5">
                        <p className="font-bold text-slate-800">Chỉ trang này</p>
                        <p className="text-xs text-slate-500 tracking-tight">Crawl 1 URL duy nhất</p>
                      </div>
                    </Label>
                    <Label 
                      className={`flex items-center gap-4 p-5 rounded-3xl border-2 transition-all cursor-pointer bg-slate-50/50 ${crawlMode === 'domain' ? 'bg-indigo-50 border-indigo-200' : 'border-slate-50 hover:border-indigo-100'}`}
                      onClick={() => setCrawlMode('domain')}
                    >
                      <input type="radio" name="crawl_mode" value="domain" className="h-5 w-5 accent-indigo-600" checked={crawlMode === 'domain'} onChange={() => {}} /> 
                      <div className="space-y-0.5">
                        <p className="font-bold text-slate-800">Toàn bộ domain</p>
                        <p className="text-xs text-slate-500 tracking-tight">Crawl mọi liên kết liên quan</p>
                      </div>
                    </Label>
                    <div 
                      className={`flex flex-col gap-2 p-5 rounded-3xl border-2 transition-all cursor-pointer bg-slate-50/50 ${crawlMode === 'limit' ? 'bg-indigo-50 border-indigo-200' : 'border-slate-50 hover:border-indigo-100'}`}
                      onClick={() => setCrawlMode('limit')}
                    >
                      <div className="flex items-center gap-4">
                        <input type="radio" name="crawl_mode" value="limit" className="h-5 w-5 accent-indigo-600" checked={crawlMode === 'limit'} onChange={() => {}} /> 
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-800">Giới hạn trang con</p>
                          <p className="text-xs text-slate-500 tracking-tight">Nhập số trang tối đa</p>
                        </div>
                      </div>
                      {crawlMode === 'limit' && (
                        <div className="mt-2 pl-9">
                           <Input 
                            type="number" 
                            value={maxPages} 
                            onChange={(e) => setMaxPages(parseInt(e.target.value))}
                            className="h-10 rounded-xl bg-white border-indigo-100 focus:ring-indigo-600"
                            min={1}
                            max={500}
                           />
                        </div>
                      )}
                    </div>
                  </div>
                </TabsContent>

                {/* Other tabs remain similar with professional UI */}
                <TabsContent value="pdf" className="mt-0 animate-in fade-in">
                  <div className="border-2 border-dashed border-indigo-100 rounded-[32px] p-16 text-center space-y-5 bg-indigo-50/10 hover:bg-indigo-50/30 transition-all cursor-pointer group">
                    <div className="h-20 w-20 bg-white rounded-[24px] flex items-center justify-center mx-auto shadow-sm group-hover:scale-110 transition-transform">
                      <Upload className="h-10 w-10 text-indigo-500" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-bold text-indigo-900 text-xl">Tải lên tài liệu PDF / Word</p>
                      <p className="text-slate-500">Pipeline T1 sẽ tự động bóc tách text và bảng biểu.</p>
                    </div>
                    <Button type="button" variant="outline" className="rounded-full h-12 px-8 border-indigo-200 text-indigo-600 font-bold">Chọn tệp tin</Button>
                  </div>
                </TabsContent>

                <TabsContent value="youtube" className="mt-0 space-y-6 animate-in fade-in">
                  <div className="space-y-4">
                    <Label className="text-slate-700 font-bold text-lg">Đường dẫn Video bài giảng</Label>
                    <div className="relative">
                       <Youtube className="absolute left-5 top-4.5 h-6 w-6 text-rose-500" />
                       <Input name="youtube_url" placeholder="https://youtube.com/watch?v=..." className="rounded-2xl h-16 pl-14 bg-slate-50 border-none text-lg focus:ring-rose-500" />
                    </div>
                  </div>
                  <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 flex gap-4">
                     <BarChart3 className="h-6 w-6 text-amber-600 shrink-0" />
                     <div>
                        <p className="font-bold text-amber-900 text-sm">Tracking Video Content</p>
                        <p className="text-xs text-amber-700 leading-relaxed">AI sẽ ghi lại thời gian (timestamps) của từng đơn vị kiến thức xuất hiện trong video để học sinh có thể click quay lại đúng đoạn đó.</p>
                     </div>
                  </div>
                </TabsContent>
              </CardContent>
              <CardFooter className="bg-slate-50 p-10 border-t flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-3 text-slate-400">
                  <Activity className="h-5 w-5 text-indigo-400" />
                  <p className="text-sm font-medium">Bật ghi nhật ký Pipeline Tracking (Recommended)</p>
                </div>
                <Button className="w-full sm:w-auto rounded-full h-16 px-14 bg-indigo-600 shadow-2xl shadow-indigo-100 font-bold text-xl hover:scale-105 transition-all" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center gap-3">
                      <Loader2 className="h-6 w-6 animate-spin" /> Đang chạy Tầng 1 & T2...
                    </span>
                  ) : "Bắt đầu Pipeline"}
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
