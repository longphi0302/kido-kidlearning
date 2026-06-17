
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { FileText, Search, CheckCircle2, Clock, MoreVertical, Trash2, RefreshCw, Eye, Layers, FileType } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import Link from 'next/link'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function ContentHubPage() {
  const contents = [
    {
      id: '1',
      name: 'Toán 4 - Phân số cơ bản (Chương 3)',
      type: 'PDF',
      status1: 'completed',
      status2: 'completed',
      units: 12,
      words: 2450,
      segments: 8,
      date: '15/03/2024'
    },
    {
      id: '2',
      name: 'Video: Hệ mặt trời và các hành tinh',
      type: 'YouTube',
      status1: 'completed',
      status2: 'processing',
      units: 0,
      words: 1800,
      segments: 5,
      date: '14/03/2024'
    },
    {
      id: '3',
      name: 'Ảnh chụp bài tập Tiếng Việt lớp 4',
      type: 'Image (OCR)',
      status1: 'processing',
      status2: 'not_started',
      units: 0,
      words: 450,
      segments: 2,
      date: '16/03/2024'
    }
  ]

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="teacher" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2">Kho Tri Thức (Knowledge Base)</h1>
          </header>
          
          <main className="p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-headline font-bold text-slate-900">Quản lý Tài liệu thô</h2>
                <p className="text-slate-500">Theo dõi luồng dữ liệu từ Ingestion đến Knowledge Extraction.</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="rounded-full border-indigo-100 text-indigo-600">
                  <RefreshCw className="h-4 w-4 mr-2" /> Làm mới
                </Button>
                <Button asChild className="rounded-full bg-indigo-600 shadow-xl shadow-indigo-100 font-bold px-6">
                  <Link href="/teacher/ingestion">+ Nhập nội dung mới</Link>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-none shadow-sm bg-white p-4 flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                  <FileType className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">142</div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Tài liệu thô</div>
                </div>
              </Card>
              <Card className="border-none shadow-sm bg-white p-4 flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Layers className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">845</div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Đơn vị kiến thức</div>
                </div>
              </Card>
              <Card className="border-none shadow-sm bg-white p-4 flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">92%</div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Tỷ lệ hoàn thành</div>
                </div>
              </Card>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
              <Input placeholder="Tìm kiếm tài liệu thô..." className="pl-11 rounded-xl h-12 bg-white border-slate-100 focus:ring-indigo-500" />
            </div>

            <div className="grid grid-cols-1 gap-4">
              {contents.map((item) => (
                <Card key={item.id} className="border-none shadow-sm hover:shadow-lg transition-all group overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="flex items-center gap-4 min-w-[300px]">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 transition-colors">
                          <FileText className="h-7 w-7 text-indigo-600 group-hover:text-white transition-colors" />
                        </div>
                        <div className="space-y-1">
                          <Link href={`/teacher/content/${item.id}`} className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors text-lg decoration-indigo-600 hover:underline underline-offset-4">
                            {item.name}
                          </Link>
                          <div className="flex items-center gap-3">
                            <Badge variant="secondary" className="text-[10px] bg-slate-100 text-slate-600 border-none font-bold uppercase">
                              {item.type}
                            </Badge>
                            <span className="text-xs text-slate-400 font-medium">{item.date}</span>
                            <span className="text-xs text-slate-400 font-medium">• {item.words} từ</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex-1 max-w-md space-y-3">
                        <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          <span>Tiến độ Pipeline</span>
                          <span>{item.status2 === 'completed' ? '100%' : '50%'}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                           <div className="space-y-1">
                             <div className="flex items-center justify-between">
                               <span className="text-[9px] font-bold text-slate-500 uppercase">Tầng 1 (Ingestion)</span>
                               {item.status1 === 'completed' ? <CheckCircle2 className="h-3 w-3 text-emerald-500" /> : <Clock className="h-3 w-3 text-amber-500 animate-pulse" />}
                             </div>
                             <Progress value={item.status1 === 'completed' ? 100 : 60} className="h-1.5 bg-slate-100" />
                           </div>
                           <div className="space-y-1">
                             <div className="flex items-center justify-between">
                               <span className="text-[9px] font-bold text-slate-500 uppercase">Tầng 2 (Extraction)</span>
                               {item.status2 === 'completed' ? <CheckCircle2 className="h-3 w-3 text-emerald-500" /> : item.status2 === 'processing' ? <Clock className="h-3 w-3 text-amber-500 animate-pulse" /> : <div className="h-3 w-3 rounded-full border border-slate-200" />}
                             </div>
                             <Progress value={item.status2 === 'completed' ? 100 : item.status2 === 'processing' ? 30 : 0} className="h-1.5 bg-slate-100" />
                           </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 lg:border-l lg:pl-6 border-slate-100">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-indigo-600">{item.units}</div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Kiến thức</p>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button asChild variant="outline" size="icon" className="rounded-full hover:bg-indigo-50 border-indigo-100 text-indigo-600">
                             <Link href={`/teacher/content/${item.id}`}><Eye className="h-4 w-4" /></Link>
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="rounded-full">
                                <MoreVertical className="h-5 w-5 text-slate-400" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="rounded-xl p-2 w-52">
                              <DropdownMenuItem asChild className="rounded-lg cursor-pointer">
                                <Link href={`/teacher/content/${item.id}`} className="flex items-center"><Eye className="h-4 w-4 mr-2" /> Xem chi tiết</Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem className="rounded-lg cursor-pointer">
                                <RefreshCw className="h-4 w-4 mr-2" /> Re-process Tầng 2
                              </DropdownMenuItem>
                              <DropdownMenuItem className="rounded-lg cursor-pointer text-destructive focus:text-destructive">
                                <Trash2 className="h-4 w-4 mr-2" /> Xóa tài liệu
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 text-center p-12 border-2 border-dashed border-slate-100 rounded-[40px] bg-slate-50/30">
              <div className="h-20 w-20 bg-white rounded-[24px] flex items-center justify-center mx-auto mb-4 shadow-sm">
                <FileText className="h-10 w-10 text-slate-200" />
              </div>
              <h3 className="font-bold text-slate-500 text-xl">Bạn đã xem hết kho tài liệu</h3>
              <p className="text-sm text-slate-400 mt-1">Nhập thêm tài liệu để làm giàu kho tri thức Kiddio.</p>
              <Button asChild className="mt-6 rounded-full bg-indigo-600">
                <Link href="/teacher/ingestion">Nhập nội dung mới ngay</Link>
              </Button>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
