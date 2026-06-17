
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Network, 
  GitMerge, 
  ArrowRight, 
  Lock, 
  Unlock, 
  CheckCircle2, 
  Layers,
  Search,
  Plus
} from 'lucide-react'
import { Input } from '@/components/ui/input'

interface SkillNode {
  id: string;
  name: string;
  grade: number;
  difficulty: number;
  status: 'mastered' | 'learning' | 'locked' | 'open';
  prerequisites: string[];
}

export default function SkillGraphPage() {
  const skills: SkillNode[] = [
    { id: '1', name: 'Nhận biết phân số', grade: 3, difficulty: 1, status: 'mastered', prerequisites: [] },
    { id: '2', name: 'Đọc và viết phân số', grade: 3, difficulty: 1, status: 'mastered', prerequisites: ['1'] },
    { id: '3', name: 'So sánh phân số', grade: 4, difficulty: 2, status: 'learning', prerequisites: ['2'] },
    { id: '4', name: 'Cộng phân số cùng mẫu', grade: 4, difficulty: 2, status: 'open', prerequisites: ['3'] },
    { id: '5', name: 'Cộng phân số khác mẫu', grade: 4, difficulty: 3, status: 'locked', prerequisites: ['4'] },
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'mastered': return { icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-100' };
      case 'learning': return { icon: Layers, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100' };
      case 'locked': return { icon: Lock, color: 'text-slate-400', bg: 'bg-slate-50', border: 'border-slate-100' };
      default: return { icon: Unlock, color: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100' };
    }
  };

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="teacher" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2 text-xl">Skill Graph & Learning Paths</h1>
          </header>

          <main className="p-6 space-y-8 max-w-6xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-headline font-bold text-slate-900">Chuỗi Kỹ Năng (Skill Chains)</h2>
                <p className="text-slate-500">Thiết lập thứ tự học tập và điều kiện tiên quyết cho từng kỹ năng.</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="rounded-full">
                  <Network className="h-4 w-4 mr-2" /> Xem sơ đồ 2D
                </Button>
                <Button className="rounded-full bg-indigo-600 shadow-lg shadow-indigo-100">
                  <Plus className="h-4 w-4 mr-2" /> Thêm Kỹ Năng Mới
                </Button>
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input placeholder="Tìm kiếm kỹ năng: 'phân số'..." className="pl-10 rounded-xl h-12 bg-white border-slate-100 shadow-sm" />
            </div>

            <div className="space-y-4">
              {skills.map((skill, index) => {
                const config = getStatusConfig(skill.status);
                return (
                  <div key={skill.id} className="flex items-center gap-4">
                    <Card className={`flex-1 border-none shadow-sm hover:shadow-md transition-all ${config.bg} ${config.border} border`}>
                      <CardContent className="p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`h-12 w-12 rounded-2xl bg-white flex items-center justify-center shadow-sm`}>
                            <config.icon className={`h-6 w-6 ${config.color}`} />
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-900 text-lg">{skill.name}</h3>
                            <div className="flex items-center gap-3 text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
                              <span>Lớp {skill.grade}</span>
                              <span>•</span>
                              <span>Độ khó {skill.difficulty}/5</span>
                              {skill.prerequisites.length > 0 && (
                                <>
                                  <span>•</span>
                                  <span className="flex items-center gap-1"><GitMerge className="h-3 w-3" /> {skill.prerequisites.length} yêu cầu</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <Badge className={`rounded-full px-3 py-1 ${config.bg} ${config.color} border-none font-bold text-[10px] uppercase`}>
                          {skill.status}
                        </Badge>
                      </CardContent>
                    </Card>
                    
                    {index < skills.length - 1 && (
                      <div className="flex flex-col items-center">
                        <ArrowRight className="h-6 w-6 text-slate-300" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="bg-indigo-900 rounded-[32px] p-10 text-white relative overflow-hidden shadow-2xl shadow-indigo-200">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Network className="h-48 w-48" />
              </div>
              <div className="max-w-xl space-y-4 relative z-10">
                <h3 className="text-3xl font-headline font-bold">Lộ trình học tập tự động</h3>
                <p className="text-indigo-100 leading-relaxed">
                  Dựa vào Skill Graph, AI Generator sẽ tự động biết khi nào cần dạy bài mới, khi nào cần ôn tập lại kiến thức cũ để đảm bảo học sinh không bao giờ bị hổng kiến thức.
                </p>
                <div className="flex gap-4 pt-4">
                  <Button className="bg-white text-indigo-900 hover:bg-indigo-50 rounded-full h-12 px-8 font-bold">
                    Cấu hình Mastery Threshold
                  </Button>
                </div>
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
