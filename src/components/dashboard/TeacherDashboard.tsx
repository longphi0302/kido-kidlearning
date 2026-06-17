
"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, Library, FilePlus2, PieChart, Plus, ArrowUpRight, MessageSquareCode, Database, Network, ChevronRight, Globe, Zap, Search } from 'lucide-react'
import { StateWrapper } from '@/components/shared/StateWrapper'
import Link from 'next/link'
import { Input } from '@/components/ui/input'

export function TeacherDashboard() {
  const [loading, setLoading] = useState(true)
  const [quickUrl, setQuickUrl] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const stats = [
    { label: "Tổng học sinh", value: "62", change: "+12%", color: "text-emerald-600" },
    { label: "Raw Content (T1)", value: "142", change: "12 hôm nay", color: "text-indigo-600" },
    { label: "Tri thức trích xuất (T2)", value: "845", change: "92% duyệt", color: "text-purple-600" },
    { label: "Kỹ năng (T3)", value: "48", change: "5 chuỗi học", color: "text-amber-600" },
  ]

  return (
    <div className="p-6 lg:p-10 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-indigo-900">Bàn quản trị Giáo viên</h1>
          <p className="text-slate-500 mt-1">Giám sát pipeline dữ liệu từ Nguồn thô đến Nội dung học tập.</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" className="rounded-full border-indigo-100 text-indigo-600">
            <Link href="/teacher/analytics"><PieChart className="mr-2 h-4 w-4" /> Báo cáo</Link>
          </Button>
          <Button asChild className="rounded-full px-6 bg-indigo-600 hover:bg-indigo-700 h-12 shadow-lg shadow-indigo-100">
            <Link href="/teacher/ingestion"><Plus className="mr-2 h-5 w-5" /> Nhập liệu & Crawl</Link>
          </Button>
        </div>
      </div>

      <StateWrapper state={loading ? 'loading' : 'loaded'}>
        {/* Quick URL Crawl Widget */}
        <Card className="border-none shadow-xl bg-gradient-to-r from-indigo-600 to-indigo-800 text-white overflow-hidden relative mb-8">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Globe className="h-48 w-48" />
          </div>
          <CardContent className="p-8 relative z-10">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="space-y-2 flex-1">
                <Badge className="bg-white/20 text-white border-none uppercase text-[10px] tracking-widest font-bold">Tầng 1 — Ingestion</Badge>
                <h2 className="text-2xl font-headline font-bold">Crawl dữ liệu từ Website</h2>
                <p className="text-indigo-100 text-sm max-w-md">Nhập URL bài giảng hoặc tài liệu online để AI tự động trích xuất kiến thức học tập.</p>
              </div>
              <div className="w-full md:w-auto flex-1 flex gap-2">
                <div className="relative flex-1">
                  <Globe className="absolute left-3 top-3 h-5 w-5 text-indigo-300" />
                  <Input 
                    placeholder="Dán link bài học vào đây... (https://...)" 
                    className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-indigo-200 rounded-xl focus:ring-white/30"
                    value={quickUrl}
                    onChange={(e) => setQuickUrl(e.target.value)}
                  />
                </div>
                <Button asChild className="h-12 bg-white text-indigo-600 hover:bg-indigo-50 rounded-xl font-bold px-6 shrink-0">
                  <Link href={`/teacher/ingestion?url=${encodeURIComponent(quickUrl)}`}>Bắt đầu Crawl</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <Card key={i} className="border-none shadow-sm shadow-indigo-100 group hover:shadow-md transition-shadow bg-white">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs font-bold uppercase tracking-wider">{stat.label}</CardDescription>
                <CardTitle className="text-3xl font-headline">{stat.value}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`flex items-center ${stat.color} text-sm font-medium`}>
                  <ArrowUpRight className="h-4 w-4 mr-1" /> {stat.change}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-headline font-bold text-slate-800 px-1">Pipeline & Kho tri thức</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white">
                 <CardContent className="p-0">
                    <div className="p-6 space-y-4">
                       <div className="h-12 w-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                          <Database className="h-6 w-6" />
                       </div>
                       <div>
                         <h3 className="font-bold text-lg">Knowledge Base (Tầng 2)</h3>
                         <p className="text-sm text-slate-500">Duyệt xét các đơn vị tri thức AI đã trích xuất từ tài liệu thô.</p>
                       </div>
                       <Button asChild variant="secondary" className="w-full rounded-full bg-slate-50 hover:bg-indigo-50 text-indigo-600 border-none">
                          <Link href="/teacher/knowledge-base">Mở kho tri thức <ChevronRight className="ml-1 h-4 w-4" /></Link>
                       </Button>
                    </div>
                 </CardContent>
              </Card>

              <Card className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white">
                 <CardContent className="p-0">
                    <div className="p-6 space-y-4">
                       <div className="h-12 w-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                          <Network className="h-6 w-6" />
                       </div>
                       <div>
                         <h3 className="font-bold text-lg">Skill Graph (Tầng 3)</h3>
                         <p className="text-sm text-slate-500">Thiết lập mối quan hệ prerequisite và lộ trình kỹ năng cho học sinh.</p>
                       </div>
                       <Button asChild variant="secondary" className="w-full rounded-full bg-slate-50 hover:bg-purple-50 text-purple-600 border-none">
                          <Link href="/teacher/skill-graph">Quản lý lộ trình <ChevronRight className="ml-1 h-4 w-4" /></Link>
                       </Button>
                    </div>
                 </CardContent>
              </Card>
            </div>
            
            <Card className="border-none shadow-sm bg-white overflow-hidden">
               <CardHeader className="border-b bg-slate-50/50 py-4 px-6">
                 <div className="flex justify-between items-center">
                    <CardTitle className="text-sm font-headline uppercase tracking-widest text-slate-500">Trạng thái Ingestion gần đây (Tầng 1)</CardTitle>
                    <Link href="/teacher/content" className="text-xs font-bold text-indigo-600 hover:underline">Xem tất cả</Link>
                 </div>
               </CardHeader>
               <CardContent className="p-0">
                  <div className="divide-y divide-slate-100">
                     {[
                       { name: "SGK Toán 4 - C3", status: "completed", date: "10 phút trước" },
                       { name: "Video Phân số - YT", status: "processing", date: "Vừa xong" },
                       { name: "Homework Minh Khai", status: "completed", date: "1 giờ trước" }
                     ].map((item, i) => (
                       <div key={i} className="px-6 py-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                             <div className={`h-2 w-2 rounded-full ${item.status === 'completed' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`} />
                             <span className="text-sm font-bold text-slate-700">{item.name}</span>
                          </div>
                          <span className="text-xs text-slate-400">{item.date}</span>
                       </div>
                     ))}
                  </div>
               </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-headline font-bold text-slate-800 px-1">AI Copilot (Tầng 5)</h2>
            <div className="space-y-4">
              <Card className="border-none shadow-xl bg-indigo-600 text-white overflow-hidden relative group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                  <MessageSquareCode className="h-16 w-16" />
                </div>
                <CardHeader>
                  <CardTitle className="font-headline text-lg">Smart Lesson Planner</CardTitle>
                  <CardDescription className="text-indigo-100">Soạn giáo án chi tiết và cấu trúc hóa chỉ trong vài giây.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full bg-white text-indigo-600 hover:bg-indigo-50 rounded-full font-bold h-12 shadow-lg">
                    <Link href="/teacher/lesson-planner">Bắt đầu Soạn bài AI</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm bg-white p-6 space-y-4">
                <div className="flex items-center gap-3">
                   <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                      <Plus className="h-5 w-5" />
                   </div>
                   <h3 className="font-bold">Công cụ nhanh</h3>
                </div>
                <div className="grid grid-cols-1 gap-2">
                   <Button variant="ghost" className="justify-start text-indigo-600 hover:bg-indigo-50 h-auto py-3 px-4 rounded-xl">
                      <div className="text-left">
                         <div className="font-bold text-sm">Tạo Quiz Adaptive</div>
                         <div className="text-[10px] text-slate-500 font-medium">Tự động chọn bài tập từ T2</div>
                      </div>
                   </Button>
                   <Button variant="ghost" className="justify-start text-purple-600 hover:bg-purple-50 h-auto py-3 px-4 rounded-xl">
                      <div className="text-left">
                         <div className="font-bold text-sm">Trích xuất Từ vựng</div>
                         <div className="text-[10px] text-slate-500 font-medium">Tạo Flashcard từ bài học</div>
                      </div>
                   </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </StateWrapper>
    </div>
  )
}
