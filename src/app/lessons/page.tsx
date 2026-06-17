
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { BookOpen, Clock, Star, PlayCircle, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

export default function LessonsPage() {
  const lessons = [
    {
      id: '1',
      title: 'Phân số cơ bản',
      subject: 'Toán học',
      grade: 'Lớp 3',
      progress: 65,
      duration: '15 phút',
      status: 'In Progress',
      image: 'https://picsum.photos/seed/math1/400/250'
    },
    {
      id: '2',
      title: 'Vòng đời của Bướm',
      subject: 'Tự nhiên & Xã hội',
      grade: 'Lớp 3',
      progress: 0,
      duration: '20 phút',
      status: 'Not Started',
      image: 'https://picsum.photos/seed/science1/400/250'
    },
    {
      id: '3',
      title: 'Từ vựng Gia đình',
      subject: 'Tiếng Anh',
      grade: 'Lớp 3',
      progress: 100,
      duration: '10 phút',
      status: 'Completed',
      image: 'https://picsum.photos/seed/english1/400/250'
    }
  ]

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="student" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-indigo-50/50 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2">Bài học của tôi</h1>
          </header>
          <main className="p-6 space-y-8">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="text-2xl font-headline font-bold text-slate-900">Tiếp tục hành trình nào!</h2>
                <p className="text-slate-500">Hoàn thành các bài học để nhận thêm huy hiệu.</p>
              </div>
              <div className="flex gap-2">
                <Badge className="bg-indigo-100 text-indigo-600 hover:bg-indigo-100 border-none px-3 py-1">Tất cả</Badge>
                <Badge variant="outline" className="text-slate-400 border-slate-200 px-3 py-1">Đang học</Badge>
                <Badge variant="outline" className="text-slate-400 border-slate-200 px-3 py-1">Đã xong</Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lessons.map((lesson) => (
                <Card key={lesson.id} className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={lesson.image} 
                      alt={lesson.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      data-ai-hint="learning material"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-white/90 backdrop-blur-sm text-indigo-600 border-none shadow-sm">
                        {lesson.subject}
                      </Badge>
                    </div>
                    {lesson.status === 'Completed' && (
                      <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
                        <CheckCircle2 className="h-12 w-12 text-white drop-shadow-md" />
                      </div>
                    )}
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="font-headline text-lg group-hover:text-indigo-600 transition-colors">
                      {lesson.title}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <Clock className="h-3 w-3" /> {lesson.duration} • {lesson.grade}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-bold text-slate-400">
                        <span>TIẾN ĐỘ</span>
                        <span>{lesson.progress}%</span>
                      </div>
                      <Progress value={lesson.progress} className="h-1.5 bg-indigo-50" />
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className={`w-full rounded-full font-bold ${lesson.status === 'Completed' ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-indigo-600 shadow-lg shadow-indigo-100'}`}>
                      <Link href={`/lessons/${lesson.id}`}>
                        {lesson.status === 'Completed' ? 'Xem lại bài' : lesson.status === 'In Progress' ? 'Tiếp tục học' : 'Bắt đầu học'}
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
