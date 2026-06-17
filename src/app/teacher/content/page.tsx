
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Library, FileText, Search, Filter, ArrowUpRight, MoreVertical, Trash2, Edit, CheckCircle2 } from 'lucide-react'
import { Input } from '@/components/ui/input'

export default function ContentHubPage() {
  const contents = [
    {
      id: '1',
      name: 'Toán 4 - Chương 3: Phân số',
      type: 'PDF',
      subject: 'Toán',
      grade: '4',
      ingestion: 'completed',
      extraction: 'completed',
      units: 24,
      date: '12/03/2024'
    },
    {
      id: '2',
      name: 'Video: Vòng đời của Bướm',
      type: 'YouTube',
      subject: 'Tự nhiên & Xã hội',
      grade: '3',
      ingestion: 'completed',
      extraction: 'processing',
      units: 12,
      date: '10/03/2024'
    },
    {
      id: '3',
      name: 'Bài tập Tiếng Anh: Family',
      type: 'DOCX',
      subject: 'Tiếng Anh',
      grade: '4',
      ingestion: 'completed',
      extraction: 'completed',
      units: 8,
      date: '08/03/2024'
    }
  ]

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="teacher" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-indigo-50/50 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2">Knowledge Base Management</h1>
          </header>
          
          <main className="p-6 space-y-6 max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-headline font-bold text-slate-900">Kho Kiến Thức Hệ Thống</h2>
                <p className="text-slate-500">Quản lý nội dung thô và các đơn vị kiến thức AI đã trích xuất.</p>
              </div>
              <Button asChild className="rounded-full bg-indigo-600 hover:bg-indigo-700 h-12 px-6 shadow-lg shadow-indigo-100">
                <a href="/teacher/ingestion">+ Thêm Nội Dung Mới</a>
              </Button>
            </div>

            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input placeholder="Tìm kiếm tài liệu, khái niệm..." className="pl-10 rounded-xl bg-white border-slate-100 shadow-sm" />
              </div>
              <Button variant="outline" className="rounded-xl border-slate-100 bg-white shadow-sm">
                <Filter className="mr-2 h-4 w-4" /> Lọc
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {contents.map((item) => (
                <Card key={item.id} className="border-none shadow-sm hover:shadow-md transition-shadow group overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row items-stretch md:items-center">
                      <div className="w-full md:w-2 bg-indigo-600" />
                      <div className="flex-1 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="h-12 w-12 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
                            <FileText className="h-6 w-6 text-indigo-600" />
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{item.name}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="secondary" className="bg-slate-100 text-slate-500 border-none px-2 py-0">
                                {item.type}
                              </Badge>
                              <span className="text-xs text-slate-400">• {item.subject} Lớp {item.grade} • {item.date}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-12">
                          <div className="space-y-1.5 text-center md:text-left">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Trạng thái Pipeline</p>
                            <div className="flex items-center gap-4">
                              <div className="flex flex-col items-center">
                                <CheckCircle2 className={`h-4 w-4 ${item.ingestion === 'completed' ? 'text-emerald-500' : 'text-slate-200'}`} />
                                <span className="text-[9px] mt-1 text-slate-500 font-medium">Tầng 1</span>
                              </div>
                              <div className="h-px w-6 bg-slate-100" />
                              <div className="flex flex-col items-center">
                                {item.extraction === 'processing' ? (
                                  <div className="h-4 w-4 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" />
                                ) : (
                                  <CheckCircle2 className={`h-4 w-4 ${item.extraction === 'completed' ? 'text-emerald-500' : 'text-slate-200'}`} />
                                )}
                                <span className="text-[9px] mt-1 text-slate-500 font-medium">Tầng 2</span>
                              </div>
                            </div>
                          </div>

                          <div className="text-center md:text-right border-l pl-8 border-slate-100 hidden sm:block">
                            <div className="text-2xl font-bold text-indigo-600">{item.units}</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Đơn vị KT</div>
                          </div>

                          <div className="flex gap-2">
                            <Button variant="ghost" size="icon" className="rounded-full hover:bg-indigo-50 hover:text-indigo-600">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="rounded-full hover:bg-red-50 hover:text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-200">
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-xl space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-bold uppercase tracking-widest border border-white/20 backdrop-blur-sm">
                    <Library className="h-3 w-3" /> Tip công cụ
                  </div>
                  <h3 className="text-2xl font-headline font-bold">Kiểm duyệt tri thức</h3>
                  <p className="text-indigo-100 leading-relaxed">
                    Mỗi Đơn vị kiến thức AI trích xuất sẽ có điểm tin cậy (Confidence Score). 
                    Giáo viên nên ưu tiên xem lại các nội dung có điểm dưới 70% để đảm bảo chất lượng bài học cho học sinh.
                  </p>
                </div>
                <Button className="bg-white text-indigo-900 hover:bg-indigo-50 rounded-full px-8 h-12 font-bold shrink-0">
                  Mở Dashboard Kiểm Duyệt
                </Button>
              </div>
              <div className="absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l from-white/10 to-transparent pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 h-64 w-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
