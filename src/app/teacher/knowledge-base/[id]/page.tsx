
"use client"

import React, { use, useState } from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  ChevronLeft, 
  Save, 
  Trash2, 
  Flag, 
  CheckCircle2, 
  ExternalLink,
  BookOpen,
  History,
  Sparkles,
  AlertCircle
} from 'lucide-react'
import Link from 'next/link'
import { toast } from '@/hooks/use-toast'

export default function KnowledgeUnitDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const [loading, setLoading] = useState(false);

  // Giả lập dữ liệu đơn vị tri thức (Tầng 2)
  const [unit, setUnit] = useState({
    id: id,
    name: "Cộng phân số cùng mẫu",
    type: "formula",
    content: "Muốn cộng hai phân số có cùng mẫu số, ta cộng hai tử số với nhau và giữ nguyên mẫu số.",
    difficulty: 2,
    confidence: 0.95,
    status: "ai_generated",
    source: "SGK Toán 4 - Trang 15",
    subject: "Toán học",
    grade: 4
  });

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Đã cập nhật tri thức", description: "Thay đổi đã được lưu vào Knowledge Base." });
    }, 800);
  };

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="teacher" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <Button variant="ghost" asChild className="rounded-full h-9 px-3 text-slate-500">
               <Link href="/teacher/knowledge-base"><ChevronLeft className="h-4 w-4 mr-1" /> Quay lại kho</Link>
            </Button>
            <div className="h-4 w-px bg-slate-200 mx-2" />
            <h1 className="font-headline font-bold text-indigo-900 truncate">Biên tập tri thức: {unit.name}</h1>
          </header>
          
          <main className="p-6 space-y-6 max-w-4xl mx-auto w-full">
            <div className="flex justify-between items-center">
              <div className="space-y-1">
                 <Badge className="bg-indigo-50 text-indigo-600 border-none uppercase text-[10px] px-2">{unit.type}</Badge>
                 <h2 className="text-2xl font-headline font-bold text-slate-900">Thông tin chi tiết</h2>
              </div>
              <div className="flex gap-2">
                 <Button variant="outline" className="rounded-full text-rose-600 border-rose-100 hover:bg-rose-50">
                    <Trash2 className="h-4 w-4" />
                 </Button>
                 <Button onClick={handleSave} disabled={loading} className="rounded-full bg-indigo-600 shadow-lg shadow-indigo-100 font-bold px-8">
                    {loading ? "Đang lưu..." : <><Save className="h-4 w-4 mr-2" /> Lưu thay đổi</>}
                 </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden">
                <CardHeader className="bg-slate-50/50 border-b py-4 px-6 flex flex-row items-center justify-between">
                   <CardTitle className="text-sm font-headline uppercase tracking-widest text-slate-500">Nội dung tri thức</CardTitle>
                   <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      <Sparkles className="h-3 w-3" /> AI Confidence: {Math.round(unit.confidence * 100)}%
                   </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-2">
                    <Label className="text-slate-500 font-bold">Tên hiển thị</Label>
                    <Input 
                      value={unit.name} 
                      onChange={(e) => setUnit({...unit, name: e.target.value})}
                      className="rounded-xl border-slate-100 h-12 text-lg font-bold focus:ring-indigo-500" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-500 font-bold">Giải thích / Công thức</Label>
                    <Textarea 
                      value={unit.content} 
                      onChange={(e) => setUnit({...unit, content: e.target.value})}
                      className="rounded-xl border-slate-100 min-h-[150px] text-base leading-relaxed focus:ring-indigo-500" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-slate-500 font-bold">Độ khó (1-5)</Label>
                      <Input type="number" value={unit.difficulty} className="rounded-xl border-slate-100" min={1} max={5} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-slate-500 font-bold">Trạng thái phê duyệt</Label>
                      <div className="flex items-center gap-2 h-10">
                        <Badge className="bg-amber-50 text-amber-600 border-none font-bold">Chờ duyệt (AI Generated)</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-none shadow-sm bg-white rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-indigo-600" /> Ngữ cảnh hệ thống
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Môn học:</span>
                      <span className="font-bold text-slate-700">{unit.subject}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Khối lớp:</span>
                      <span className="font-bold text-slate-700">Lớp {unit.grade}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Nguồn trích xuất:</span>
                      <span className="font-bold text-indigo-600 flex items-center gap-1">
                        <ExternalLink className="h-3 w-3" /> {unit.source}
                      </span>
                    </div>
                  </div>
                </Card>

                <Card className="border-none shadow-sm bg-white rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <History className="h-4 w-4 text-purple-600" /> Lịch sử thay đổi
                  </h3>
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <div className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-[10px] font-bold text-slate-400 shrink-0">AI</div>
                      <div>
                        <p className="text-xs font-bold text-slate-700">Trích xuất tự động</p>
                        <p className="text-[10px] text-slate-400">15/03/2024 14:25</p>
                      </div>
                    </div>
                    <div className="p-3 bg-amber-50 rounded-xl flex items-start gap-2">
                       <AlertCircle className="h-3 w-3 text-amber-600 shrink-0 mt-0.5" />
                       <p className="text-[10px] text-amber-700 italic">Cần kiểm tra lại độ chính xác của công thức trước khi đưa vào bài học chính thức.</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
