
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trophy, Star, Flame, Medal, Target, Zap } from 'lucide-react'

export default function AchievementsPage() {
  const badges = [
    { id: 1, title: 'Siêu Chiến Binh', desc: 'Học 7 ngày liên tiếp', icon: Flame, color: 'text-orange-500', bg: 'bg-orange-100', unlocked: true },
    { id: 2, title: 'Thợ Săn Điểm 10', desc: 'Đạt điểm tuyệt đối 5 bài kiểm tra', icon: Target, color: 'text-indigo-500', bg: 'bg-indigo-100', unlocked: true },
    { id: 3, title: 'Học Giả Uyên Bác', desc: 'Hoàn thành 20 bài học', icon: Medal, color: 'text-amber-500', bg: 'bg-amber-100', unlocked: true },
    { id: 4, title: 'Thần Tốc', desc: 'Hoàn thành bài tập dưới 5 phút', icon: Zap, color: 'text-blue-500', bg: 'bg-blue-100', unlocked: false },
    { id: 5, title: 'Nhà Thám Hiểm', desc: 'Khám phá tất cả các môn học', icon: Star, color: 'text-emerald-500', bg: 'bg-emerald-100', unlocked: false },
    { id: 6, title: 'Vua Giải Đố', desc: 'Giải 50 câu đố flashcard', icon: Trophy, color: 'text-purple-500', bg: 'bg-purple-100', unlocked: false },
  ]

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="student" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-indigo-50/50 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2">Thành tích & Huy hiệu</h1>
          </header>
          <main className="p-6 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-indigo-600 text-white border-none shadow-xl">
                <CardHeader>
                  <CardTitle className="text-indigo-100 text-sm font-bold uppercase">Cấp độ hiện tại</CardTitle>
                </CardHeader>
                <CardContent className="text-center pb-8">
                  <div className="text-6xl font-headline font-bold mb-2">12</div>
                  <p className="text-indigo-200">Bạn chỉ còn 250 XP để lên cấp 13!</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm bg-white md:col-span-2">
                <CardHeader>
                  <CardTitle className="font-headline">Thống kê cá nhân</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 rounded-2xl bg-slate-50">
                    <div className="text-2xl font-bold text-indigo-600">1,250</div>
                    <div className="text-xs text-slate-400 font-bold uppercase">Tổng XP</div>
                  </div>
                  <div className="text-center p-4 rounded-2xl bg-slate-50">
                    <div className="text-2xl font-bold text-orange-500">7</div>
                    <div className="text-xs text-slate-400 font-bold uppercase">Ngày học</div>
                  </div>
                  <div className="text-center p-4 rounded-2xl bg-slate-50">
                    <div className="text-2xl font-bold text-emerald-500">14</div>
                    <div className="text-xs text-slate-400 font-bold uppercase">Bài học</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-headline font-bold text-slate-800">Kho huy hiệu của bạn</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {badges.map((badge) => (
                  <Card key={badge.id} className={`border-none shadow-sm transition-all ${!badge.unlocked ? 'opacity-50 grayscale' : 'hover:scale-105'}`}>
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center space-y-3">
                      <div className={`h-16 w-16 rounded-full ${badge.bg} flex items-center justify-center`}>
                        <badge.icon className={`h-8 w-8 ${badge.color}`} />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800">{badge.title}</h3>
                        <p className="text-xs text-slate-500 mt-1 leading-tight">{badge.desc}</p>
                      </div>
                      {!badge.unlocked && (
                        <Badge variant="outline" className="text-[10px] border-slate-200">Chưa mở khóa</Badge>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
