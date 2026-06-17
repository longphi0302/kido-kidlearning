"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Flame, Trophy, Star, BookOpen, Brain, ArrowRight, Zap, Target, MousePointer2, Sparkles } from 'lucide-react'
import { StateWrapper } from '@/components/shared/StateWrapper'
import Link from 'next/link'

export function StudentDashboard() {
  const [loading, setLoading] = useState(true)

  // Giả lập dữ liệu từ Tầng 4 (Student Brain)
  const studentBrain = {
    name: "Minh Khai",
    dna: {
      type: "Visual Story Explorer",
      visual: 0.85,
      stories: 0.9,
      challenges: 0.7
    },
    stats: {
      streak: 7,
      level: 12,
      xp: 1250,
      focusMinutes: 21,
      targetMinutes: 30
    },
    mastery: [
      { skill: "Cộng phân số cùng mẫu", status: "mastered", score: 0.95 },
      { skill: "So sánh phân số", status: "learning", score: 0.65 },
      { skill: "Nhân phân số", status: "locked", score: 0 }
    ]
  }

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="p-6 lg:p-10 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold text-indigo-900">Chào mừng trở lại, {studentBrain.name}! 👋</h1>
          <p className="text-slate-500">Kiddio đã chuẩn bị bài học mới dựa trên DNA của bạn.</p>
        </div>
        <div className="flex gap-3">
          <Badge variant="secondary" className="px-4 py-2 rounded-full flex items-center gap-2 bg-orange-50 text-orange-600 border-orange-100 shadow-sm">
            <Flame className="h-4 w-4 fill-orange-600" />
            <span className="font-bold">{studentBrain.stats.streak} Ngày liên tiếp</span>
          </Badge>
          <Badge variant="secondary" className="px-4 py-2 rounded-full flex items-center gap-2 bg-indigo-50 text-indigo-600 border-indigo-100 shadow-sm">
            <Star className="h-4 w-4 fill-indigo-600" />
            <span className="font-bold">Cấp độ {studentBrain.stats.level}</span>
          </Badge>
        </div>
      </div>

      <StateWrapper state={loading ? 'loading' : 'loaded'}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="space-y-6">
            <Card className="border-none shadow-xl shadow-indigo-100/50 bg-indigo-600 text-white overflow-hidden relative group cursor-help">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                <Brain className="h-24 w-24" />
              </div>
              <CardHeader>
                <CardDescription className="text-indigo-100 font-bold uppercase tracking-wider text-[10px]">Learning DNA (Tầng 4)</CardDescription>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                   {studentBrain.dna.type} <Sparkles className="h-5 w-5 text-amber-300" />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-indigo-50 leading-relaxed">
                  Bạn học tốt nhất qua <b>hình ảnh</b> và các <b>câu chuyện</b>. Kiddio sẽ ưu tiên kể chuyện cho bạn.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-white/20 hover:bg-white/30 border-none text-white text-[10px]">Visual 85%</Badge>
                  <Badge className="bg-white/20 hover:bg-white/30 border-none text-white text-[10px]">Story Lover</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="font-headline text-lg flex items-center gap-2 text-slate-800">
                  <Target className="h-5 w-5 text-indigo-600" /> Mục tiêu hàng ngày
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center py-4 text-center space-y-4">
                <div className="relative h-32 w-32 flex items-center justify-center">
                  <svg className="h-full w-full rotate-[-90deg]">
                    <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-50" />
                    <circle 
                      cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                      className="text-indigo-600" 
                      strokeDasharray="364.4" 
                      strokeDashoffset={364.4 * (1 - studentBrain.stats.focusMinutes / studentBrain.stats.targetMinutes)} 
                      strokeLinecap="round" 
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold font-headline">{studentBrain.stats.targetMinutes - studentBrain.stats.focusMinutes}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">PHÚT NỮA</span>
                  </div>
                </div>
                <p className="text-sm text-slate-500 font-medium">Hôm nay: {studentBrain.stats.focusMinutes}/{studentBrain.stats.targetMinutes} phút</p>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="font-headline text-2xl">Đề xuất từ Pipeline (Tầng 5)</CardTitle>
                  <CardDescription>Dựa trên lỗ hổng kiến thức hiện tại của bạn</CardDescription>
                </div>
                <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <BookOpen className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                   <div className="space-y-1 flex-1">
                     <h3 className="text-xl font-bold text-slate-800">So sánh phân số cơ bản</h3>
                     <p className="text-sm text-slate-500">Môn: Toán học • Lớp 3 • 15 phút</p>
                   </div>
                   <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-none px-3 py-1 font-bold animate-pulse">
                     NÊN HỌC NGAY
                   </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <span>Tiến độ kỹ năng</span>
                    <span>65%</span>
                  </div>
                  <Progress value={65} className="h-2 bg-indigo-50" />
                </div>
                <Button asChild className="w-full rounded-full h-14 bg-indigo-600 shadow-lg shadow-indigo-100 font-bold text-lg group cursor-pointer">
                  <Link href="/lessons/1">
                    Tiếp tục học ngay <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <Card className="border-none shadow-sm bg-white">
                 <CardHeader className="pb-2">
                   <CardTitle className="text-sm font-headline text-slate-500 flex items-center gap-2">
                     <Brain className="h-4 w-4 text-purple-600" /> Bản đồ trí tuệ (Tầng 3)
                   </CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4">
                   {studentBrain.mastery.map((m, i) => (
                     <div key={i} className="flex items-center justify-between">
                       <span className="text-sm font-medium text-slate-700">{m.skill}</span>
                       <Badge className={`border-none text-[9px] uppercase font-bold px-2 py-0.5 ${
                         m.status === 'mastered' ? 'bg-emerald-50 text-emerald-600' :
                         m.status === 'learning' ? 'bg-amber-50 text-amber-600' :
                         'bg-slate-50 text-slate-400'
                       }`}>
                         {m.status}
                       </Badge>
                     </div>
                   ))}
                 </CardContent>
               </Card>

               <Card className="border-none shadow-sm bg-white">
                 <CardHeader className="pb-2">
                   <CardTitle className="text-sm font-headline text-slate-500 flex items-center gap-2">
                     <Zap className="h-4 w-4 text-amber-500" /> Thử thách hôm nay
                   </CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-3">
                    <Link href="/flashcards" className="p-3 bg-slate-50 rounded-xl flex items-center gap-3 group cursor-pointer hover:bg-indigo-50 transition-colors">
                      <div className="h-8 w-8 rounded-lg bg-white flex items-center justify-center shadow-sm">
                         <Trophy className="h-4 w-4 text-amber-500" />
                      </div>
                      <span className="text-xs font-bold text-slate-700">Giải 5 câu đố Flashcard</span>
                    </Link>
                    <Link href="/tutor" className="p-3 bg-slate-50 rounded-xl flex items-center gap-3 group cursor-pointer hover:bg-indigo-50 transition-colors">
                      <div className="h-8 w-8 rounded-lg bg-white flex items-center justify-center shadow-sm">
                         <MousePointer2 className="h-4 w-4 text-indigo-500" />
                      </div>
                      <span className="text-xs font-bold text-slate-700">Hỏi Kiddio về Phân số</span>
                    </Link>
                 </CardContent>
               </Card>
            </div>
          </div>

        </div>
      </StateWrapper>
    </div>
  )
}
