
"use client"

import React, { use } from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  FileText, 
  ChevronLeft, 
  CheckCircle2, 
  Clock, 
  Database, 
  Layers, 
  Code,
  Share2,
  Trash2,
  RefreshCw
} from 'lucide-react'
import Link from 'next/link'

export default function ContentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  // Giả lập dữ liệu tài liệu thô (Tầng 1)
  const content = {
    id: id,
    name: "Toán 4 - Phân số cơ bản (Chương 3)",
    type: "PDF",
    subject: "Toán học",
    grade: 4,
    uploadedAt: "15/03/2024 14:20",
    status: "completed",
    rawText: "Phân số là cách biểu diễn một phần của một đơn vị. Tử số cho biết số phần lấy ra, mẫu số cho biết đơn vị chia làm bao nhiêu phần...",
    segments: [
      { id: "seg_1", text: "Định nghĩa phân số và các thành phần tử số, mẫu số.", kuCount: 3 },
      { id: "seg_2", text: "Cách đọc và viết phân số trong các trường hợp cơ bản.", kuCount: 5 },
      { id: "seg_3", text: "Ví dụ minh họa về chia bánh và chia kẹo.", kuCount: 4 }
    ]
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="teacher" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <Button variant="ghost" asChild className="rounded-full h-9 px-3 text-slate-500">
               <Link href="/teacher/content"><ChevronLeft className="h-4 w-4 mr-1" /> Quay lại kho</Link>
            </Button>
            <div className="h-4 w-px bg-slate-200 mx-2" />
            <h1 className="font-headline font-bold text-indigo-900 truncate">Chi tiết tài liệu: {content.name}</h1>
          </header>
          
          <main className="p-6 space-y-6 max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-xl shadow-indigo-100">
                  <FileText className="h-8 w-8" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-headline font-bold text-slate-900">{content.name}</h2>
                    <Badge className="bg-emerald-50 text-emerald-600 border-none px-2"><CheckCircle2 className="h-3 w-3 mr-1" /> Tầng 1 Xong</Badge>
                  </div>
                  <p className="text-slate-500 text-sm">{content.subject} • Lớp {content.grade} • Tải lên: {content.uploadedAt}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="rounded-full border-slate-200">
                  <RefreshCw className="h-4 w-4 mr-2" /> Re-process T2
                </Button>
                <Button className="rounded-full bg-indigo-600 shadow-lg shadow-indigo-100 font-bold">
                  <Share2 className="h-4 w-4 mr-2" /> Chia sẻ
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card className="border-none shadow-sm bg-white overflow-hidden rounded-2xl">
                  <CardHeader className="bg-slate-50/50 border-b py-4">
                    <CardTitle className="text-sm font-headline uppercase tracking-widest text-slate-500 flex items-center gap-2">
                      <Code className="h-4 w-4" /> Dữ liệu thô đã chuẩn hóa
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="prose prose-slate max-w-none">
                      <p className="text-slate-700 leading-relaxed font-mono text-sm whitespace-pre-wrap bg-slate-50 p-6 rounded-xl border border-slate-100">
                        {content.rawText}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-sm bg-white overflow-hidden rounded-2xl">
                  <CardHeader className="bg-slate-50/50 border-b py-4">
                    <CardTitle className="text-sm font-headline uppercase tracking-widest text-slate-500 flex items-center gap-2">
                      <Layers className="h-4 w-4" /> Phân đoạn văn bản (Segments)
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-slate-100">
                      {content.segments.map((seg, i) => (
                        <div key={seg.id} className="p-4 hover:bg-slate-50 transition-colors flex justify-between items-center gap-4">
                          <div className="flex gap-3">
                            <span className="h-6 w-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-[10px] font-bold shrink-0">#{i+1}</span>
                            <p className="text-sm text-slate-600 line-clamp-2 italic">"{seg.text}"</p>
                          </div>
                          <Badge variant="secondary" className="bg-indigo-50 text-indigo-600 border-none shrink-0">
                            {seg.kuCount} KUs trích xuất
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="border-none shadow-sm bg-indigo-900 text-white rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Database className="h-24 w-24" />
                  </div>
                  <div className="relative z-10 space-y-4">
                    <h3 className="font-headline font-bold text-lg">Kết quả Tầng 2</h3>
                    <p className="text-indigo-100 text-sm leading-relaxed">Dựa trên tài liệu này, AI đã tạo ra 12 đơn vị kiến thức có cấu trúc trong Kho tri thức.</p>
                    <Button asChild className="w-full bg-white text-indigo-900 hover:bg-indigo-50 rounded-full font-bold">
                      <Link href="/teacher/knowledge-base">Xem trong Knowledge Base</Link>
                    </Button>
                  </div>
                </Card>

                <Card className="border-none shadow-sm bg-white rounded-2xl p-6">
                  <h3 className="font-bold text-slate-800 mb-4">Hành động hệ thống</h3>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start text-rose-600 hover:text-rose-700 hover:bg-rose-50 border-slate-100 rounded-xl">
                      <Trash2 className="h-4 w-4 mr-2" /> Xóa tài liệu thô
                    </Button>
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
