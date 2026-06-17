
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  HeartHandshake, 
  TrendingUp, 
  Calendar, 
  MessageCircle, 
  Star, 
  Flame,
  Brain,
  Zap,
  ChevronRight,
  BookOpen
} from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export default function ParentPage() {
  const activities = [
    { child: "Minh Khai", action: "Hoàn thành bài Phân số", time: "10 phút trước", score: "90%" },
    { child: "Minh Khai", action: "Đạt huy hiệu Siêu Chiến Binh", time: "2 giờ trước", score: "New!" },
    { child: "Minh Khai", action: "Vừa hỏi Kiddio về cách tính diện tích", time: "Sáng nay", score: "Help" },
  ]

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#FFF9FE]">
        <AppSidebar role="parent" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-purple-50 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-purple-900 ml-2 text-xl">Đồng hành cùng con</h1>
          </header>
          
          <main className="p-6 space-y-8 max-w-6xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-4 border-white shadow-xl">
                  <AvatarImage src="https://picsum.photos/seed/child1/200/200" />
                  <AvatarFallback>MK</AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-2xl font-headline font-bold text-slate-900">Con đang làm rất tốt, ba mẹ ạ!</h2>
                  <p className="text-slate-500">Xem tiến độ của <b>Minh Khai</b> hôm nay.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Badge variant="secondary" className="bg-orange-50 text-orange-600 border-none px-4 py-2 rounded-full font-bold">
                  <Flame className="h-4 w-4 mr-2 fill-orange-600" /> 7 Ngày liên tiếp
                </Badge>
                <Badge variant="secondary" className="bg-purple-50 text-purple-600 border-none px-4 py-2 rounded-full font-bold">
                  <Star className="h-4 w-4 mr-2 fill-purple-600" /> Level 12
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-none shadow-sm bg-white p-6 space-y-4">
                <div className="h-10 w-10 rounded-xl bg-pink-50 flex items-center justify-center text-pink-600">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-3xl font-bold">85%</div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Thành thạo kỹ năng tuần này</div>
                </div>
              </Card>

              <Card className="border-none shadow-sm bg-white p-6 space-y-4">
                <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <Brain className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-3xl font-bold">120</div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Từ vựng mới đã học</div>
                </div>
              </Card>

              <Card className="border-none shadow-sm bg-white p-6 space-y-4">
                <div className="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-3xl font-bold">420 XP</div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Điểm kinh nghiệm tích lũy hôm nay</div>
                </div>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="border-none shadow-sm bg-white overflow-hidden">
                <CardHeader className="bg-slate-50/50 py-4 px-6 border-b">
                  <CardTitle className="text-sm font-headline uppercase tracking-widest text-slate-500">Hoạt động mới nhất</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-100">
                    {activities.map((act, i) => (
                      <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-2 rounded-full bg-purple-500" />
                          <div>
                            <p className="text-sm font-bold text-slate-700">{act.action}</p>
                            <p className="text-[10px] text-slate-400">{act.time}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="border-purple-100 text-purple-600">{act.score}</Badge>
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full h-12 text-purple-600 font-bold text-xs">
                    Xem toàn bộ nhật ký <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-xl bg-purple-600 text-white p-8 rounded-[32px] relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                  <HeartHandshake className="h-32 w-32" />
                </div>
                <div className="relative z-10 space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-headline font-bold">Learning DNA của Minh Khai</h3>
                    <p className="text-purple-100 text-sm">Con học hiệu quả nhất qua <b>Hình ảnh</b> và <b>Câu kể chuyện</b>. Kiddio đang tối ưu bài học theo DNA này.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/20 p-4 rounded-2xl">
                      <p className="text-[10px] font-bold uppercase text-purple-200">Visual</p>
                      <p className="text-xl font-bold">85%</p>
                    </div>
                    <div className="bg-white/20 p-4 rounded-2xl">
                      <p className="text-[10px] font-bold uppercase text-purple-200">Storytelling</p>
                      <p className="text-xl font-bold">92%</p>
                    </div>
                  </div>
                  <Button className="bg-white text-purple-600 hover:bg-purple-50 rounded-full font-bold w-full h-12">
                    Xem báo cáo chi tiết
                  </Button>
                </div>
              </Card>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
