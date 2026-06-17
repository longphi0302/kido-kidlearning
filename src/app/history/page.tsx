
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { History, BookOpen, Brain, Trophy, ChevronRight } from 'lucide-react'

export default function HistoryPage() {
  const activities = [
    { id: 1, type: 'lesson', title: 'Phân số cơ bản', date: '2 giờ trước', icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50', score: '85%' },
    { id: 2, type: 'flashcard', title: 'Ôn tập Bảng cửu chương 7', date: '5 giờ trước', icon: Brain, color: 'text-purple-600', bg: 'bg-purple-50', score: '12 thẻ' },
    { id: 3, type: 'achievement', title: 'Nhận huy hiệu "Học Giả Uyên Bác"', date: 'Hôm qua', icon: Trophy, color: 'text-amber-600', bg: 'bg-amber-50', score: '+100 XP' },
    { id: 4, type: 'lesson', title: 'Từ vựng Tiếng Anh: Gia đình', date: '2 ngày trước', icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50', score: '100%' },
    { id: 5, type: 'flashcard', title: 'Luyện tập phát âm âm "th"', date: '3 ngày trước', icon: Brain, color: 'text-purple-600', bg: 'bg-purple-50', score: '5 thẻ' },
  ]

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="student" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-indigo-50/50 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2">Nhật ký học tập</h1>
          </header>
          <main className="p-6 max-w-4xl mx-auto w-full">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-12 w-12 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-100">
                <History className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-headline font-bold text-slate-900">Mọi nỗ lực đều được ghi nhận</h2>
                <p className="text-slate-500">Xem lại các hoạt động và tiến bộ của bạn.</p>
              </div>
            </div>

            <div className="space-y-4">
              {activities.map((activity) => (
                <Card key={activity.id} className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-xl ${activity.bg} flex items-center justify-center shrink-0`}>
                        <activity.icon className={`h-6 w-6 ${activity.color}`} />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{activity.title}</h3>
                        <p className="text-xs text-slate-400 font-medium">{activity.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="secondary" className="bg-slate-50 text-slate-600 border-none px-3">
                        {activity.score}
                      </Badge>
                      <ChevronRight className="h-5 w-5 text-slate-300 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 text-center p-8 border-2 border-dashed border-slate-100 rounded-3xl">
              <p className="text-slate-400 text-sm italic">Bạn đã xem hết lịch sử của 7 ngày qua.</p>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
