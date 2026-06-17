
"use client"

import React, { useState } from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Edit3, 
  Trash2, 
  Flag, 
  ExternalLink,
  ChevronDown,
  BookOpen,
  Brain,
  Lightbulb,
  FileQuestion,
  Wrench,
  Info,
  Scale,
  Eye
} from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import Link from 'next/link'

type KnowledgeType = 'concept' | 'definition' | 'example' | 'formula' | 'exercise' | 'skill' | 'fact' | 'rule';

interface KnowledgeUnit {
  id: string;
  type: KnowledgeType;
  name: string;
  content: string;
  difficulty: number;
  confidence: number;
  status: 'ai_generated' | 'teacher_approved' | 'teacher_edited' | 'flagged';
  source: string;
}

const typeConfig: Record<KnowledgeType, { label: string, icon: any, color: string, bg: string }> = {
  concept: { label: 'Khái niệm', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
  definition: { label: 'Định nghĩa', icon: Info, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  example: { label: 'Ví dụ', icon: Lightbulb, color: 'text-amber-600', bg: 'bg-amber-50' },
  formula: { label: 'Công thức', icon: Scale, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  exercise: { label: 'Bài tập', icon: FileQuestion, color: 'text-purple-600', bg: 'bg-purple-50' },
  skill: { label: 'Kỹ năng', icon: Wrench, color: 'text-rose-600', bg: 'bg-rose-50' },
  fact: { label: 'Sự thật', icon: Brain, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  rule: { label: 'Quy tắc', icon: AlertCircle, color: 'text-orange-600', bg: 'bg-orange-50' }
};

export default function KnowledgeBasePage() {
  const [search, setSearch] = useState('');
  
  const mockUnits: KnowledgeUnit[] = [
    {
      id: '1',
      type: 'concept',
      name: 'Phân số',
      content: 'Phân số có tử số và mẫu số. Tử số là số tự nhiên viết trên gạch ngang, mẫu số là số tự nhiên khác 0 viết dưới gạch ngang.',
      difficulty: 2,
      confidence: 0.98,
      status: 'teacher_approved',
      source: 'SGK Toán 4 - Trang 12'
    },
    {
      id: '2',
      type: 'formula',
      name: 'Cộng phân số cùng mẫu',
      content: 'Muốn cộng hai phân số có cùng mẫu số, ta cộng hai tử số với nhau và giữ nguyên mẫu số.',
      difficulty: 2,
      confidence: 0.95,
      status: 'ai_generated',
      source: 'SGK Toán 4 - Trang 15'
    },
    {
      id: '3',
      type: 'exercise',
      name: 'Luyện tập cộng phân số',
      content: 'Tính: 2/7 + 3/7 = ?',
      difficulty: 1,
      confidence: 0.72,
      status: 'flagged',
      source: 'Bài tập về nhà 15/03'
    }
  ];

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="teacher" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2 text-xl">Knowledge Base (Tầng 2)</h1>
          </header>

          <main className="p-6 space-y-6 max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-headline font-bold text-slate-900">Kho Tri Thức Cấu Trúc</h2>
                <p className="text-slate-500">Tìm kiếm và duyệt xét các đơn vị kiến thức AI đã trích xuất.</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="rounded-full">
                  <Filter className="h-4 w-4 mr-2" /> Bộ lọc nâng cao
                </Button>
                <Button className="rounded-full bg-indigo-600 shadow-lg shadow-indigo-100">
                  + Thêm tri thức thủ công
                </Button>
              </div>
            </div>

            <Card className="border-none shadow-sm overflow-hidden bg-white">
              <CardContent className="p-4 flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input 
                    placeholder="Tìm kiếm ngữ nghĩa: 'làm thế nào để cộng phân số'..." 
                    className="pl-10 rounded-xl h-11 bg-slate-50 border-none"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[180px] rounded-xl h-11 border-none bg-slate-50">
                    <SelectValue placeholder="Loại tri thức" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả loại</SelectItem>
                    {Object.entries(typeConfig).map(([key, config]) => (
                      <SelectItem key={key} value={key}>{config.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-4">
              {mockUnits.map((unit) => {
                const config = typeConfig[unit.type];
                return (
                  <Card key={unit.id} className="border-none shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
                    <div className={`absolute left-0 top-0 bottom-0 w-1 ${config.color.replace('text-', 'bg-')}`} />
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row justify-between gap-6">
                        <div className="flex-1 space-y-4">
                          <div className="flex items-center gap-3">
                            <div className={`h-10 w-10 rounded-xl ${config.bg} flex items-center justify-center`}>
                              <config.icon className={`h-5 w-5 ${config.color}`} />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <Link href={`/teacher/knowledge-base/${unit.id}`} className="font-bold text-slate-900 text-lg hover:text-indigo-600 transition-colors">
                                  {unit.name}
                                </Link>
                                {unit.status === 'teacher_approved' && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                                {unit.status === 'flagged' && <Flag className="h-4 w-4 text-rose-500" />}
                              </div>
                              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                                <span>{config.label}</span>
                                <span>•</span>
                                <span>Độ khó: {unit.difficulty}/5</span>
                              </div>
                            </div>
                          </div>
                          
                          <p className="text-slate-700 leading-relaxed text-base bg-slate-50 p-4 rounded-xl border border-slate-100 line-clamp-2">
                            {unit.content}
                          </p>
                          
                          <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                            <span className="flex items-center gap-1"><ExternalLink className="h-3 w-3" /> Nguồn: {unit.source}</span>
                            <span className={`px-2 py-0.5 rounded-full font-bold ${
                              unit.confidence >= 0.85 ? 'bg-emerald-50 text-emerald-600' : 
                              unit.confidence >= 0.70 ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                            }`}>
                              Tin cậy: {Math.round(unit.confidence * 100)}%
                            </span>
                          </div>
                        </div>

                        <div className="flex md:flex-col justify-end gap-2 border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-6 border-slate-100 min-w-[140px]">
                          <Button asChild className="rounded-full bg-emerald-600 hover:bg-emerald-700 h-10 px-4 font-bold text-xs">
                            <Link href={`/teacher/knowledge-base/${unit.id}`}>
                              <Eye className="h-4 w-4 mr-2" /> Xem & Duyệt
                            </Link>
                          </Button>
                          <Button variant="outline" asChild className="rounded-full h-10 px-4 font-bold text-xs border-slate-200">
                            <Link href={`/teacher/knowledge-base/${unit.id}`}>
                              <Edit3 className="h-4 w-4 mr-2" /> Chỉnh sửa
                            </Link>
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="rounded-full ml-auto md:ml-0">
                                <ChevronDown className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="rounded-xl">
                              <DropdownMenuItem className="text-rose-600 focus:text-rose-600 cursor-pointer">
                                <Trash2 className="h-4 w-4 mr-2" /> Xóa tri thức
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-amber-600 focus:text-amber-600 cursor-pointer">
                                <Flag className="h-4 w-4 mr-2" /> Gắn cờ xem lại
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <div className="bg-indigo-600 rounded-[32px] p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-indigo-100 overflow-hidden relative">
              <div className="absolute top-0 right-0 opacity-10 translate-x-1/4 -translate-y-1/4">
                <Brain className="h-64 w-64" />
              </div>
              <div className="space-y-2 relative z-10 text-center md:text-left">
                <h3 className="text-2xl font-headline font-bold">Kiddio Semantic Search</h3>
                <p className="text-indigo-100 max-w-md">Công nghệ tìm kiếm dựa trên ý nghĩa giúp bạn tìm chính xác những gì học sinh cần dạy tiếp theo.</p>
              </div>
              <Button className="bg-white text-indigo-600 hover:bg-indigo-50 rounded-full h-12 px-8 font-bold relative z-10">
                Thử nghiệm AI Search
              </Button>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
