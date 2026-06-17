"use client"

import React, { useState, useEffect } from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Lightbulb, 
  MessageSquare, 
  Sparkles,
  Trophy,
  BookOpen,
  HelpCircle,
  PlayCircle
} from 'lucide-react'
import { generatePersonalizedLesson, type GenerateLessonOutput } from '@/ai/flows/generate-personalized-lesson-flow'
import { StateWrapper } from '@/components/shared/StateWrapper'
import Link from 'next/link'
import { toast } from '@/hooks/use-toast'

export default function LessonDetailPage({ params }: { params: { id: string } }) {
  const [lesson, setLesson] = useState<GenerateLessonOutput | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentSectionIdx, setCurrentSectionIdx] = useState(0)
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    async function loadLesson() {
      try {
        // Giả lập việc fetch dữ liệu từ T2, T3, T4 trước khi gọi Generator
        const data = await generatePersonalizedLesson({
          skillId: "skill_045",
          studentId: "student_001",
          lessonType: "new_concept",
          targetDuration: 20,
          knowledgeContext: [
            { type: 'concept', name: 'Cộng phân số cùng mẫu', content: 'Muốn cộng hai phân số cùng mẫu số, ta cộng hai tử số và giữ nguyên mẫu số.' },
            { type: 'example', name: 'Ví dụ 1', content: '1/4 + 2/4 = (1+2)/4 = 3/4' }
          ],
          skillContext: {
            name: "Cộng phân số cùng mẫu",
            prerequisites: "Nhận biết phân số, So sánh phân số",
            unlocks: "Cộng phân số khác mẫu"
          },
          studentBrain: {
            dna: { dna_type: "Visual Story Explorer", visual: 0.9, loves_stories: 0.8 },
            preferences: { favorite_character: "Doraemon", favorite_topics: ["Nấu ăn"] },
            skill_mastery: { score: 0.2 },
            error_patterns: "Quên giữ nguyên mẫu số"
          }
        })
        setLesson(data)
      } catch (error) {
        console.error("AI Lesson generation failed", error)
        toast({
          variant: "destructive",
          title: "Lỗi hệ thống",
          description: "Không thể tạo bài học cá nhân hóa ngay lúc này."
        })
      } finally {
        setLoading(false)
      }
    }
    loadLesson()
  }, [])

  if (loading) return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#F9FAFF] space-y-4">
      <div className="relative">
        <div className="h-24 w-24 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin" />
        <Sparkles className="absolute inset-0 m-auto h-8 w-8 text-indigo-500 animate-pulse" />
      </div>
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-headline font-bold text-indigo-900">Kiddio đang soạn bài...</h2>
        <p className="text-slate-500">Đang tổng hợp tri thức và cá nhân hóa theo DNA của bạn</p>
      </div>
    </div>
  )

  if (!lesson) return <div>Không tìm thấy bài học.</div>

  const currentSection = lesson.sections[currentSectionIdx]
  const progress = ((currentSectionIdx + 1) / lesson.sections.length) * 100

  const handleNext = () => {
    if (currentSectionIdx < lesson.sections.length - 1) {
      setCurrentSectionIdx(prev => prev + 1)
    } else {
      setCompleted(true)
    }
  }

  const handlePrev = () => {
    setCurrentSectionIdx(prev => Math.max(0, prev - 1))
  }

  if (completed) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#F9FAFF] p-6">
        <Card className="max-w-md w-full border-none shadow-2xl bg-white text-center p-10 space-y-6 rounded-[32px]">
          <div className="flex justify-center">
            <div className="h-24 w-24 rounded-full bg-emerald-100 flex items-center justify-center">
              <Trophy className="h-12 w-12 text-emerald-600 animate-bounce" />
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold text-indigo-900">Tuyệt vời!</h2>
            <p className="text-slate-500">Bạn đã hoàn thành bài học: <br/><span className="font-bold text-slate-800">{lesson.title}</span></p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-indigo-50 p-4 rounded-2xl">
              <div className="text-2xl font-bold text-indigo-600">+50</div>
              <div className="text-[10px] font-bold text-indigo-400 uppercase">XP Nhận được</div>
            </div>
            <div className="bg-emerald-50 p-4 rounded-2xl">
              <div className="text-2xl font-bold text-emerald-600">Level Up</div>
              <div className="text-[10px] font-bold text-emerald-400 uppercase">Tiến độ kỹ năng</div>
            </div>
          </div>
          <div className="pt-4 flex flex-col gap-3">
            <Button asChild className="rounded-full h-14 bg-indigo-600 shadow-xl shadow-indigo-100 font-bold text-lg">
              <Link href="/lessons">Bài học tiếp theo</Link>
            </Button>
            <Button variant="ghost" asChild className="rounded-full h-12 text-slate-500">
              <Link href="/dashboard">Về Trang chủ</Link>
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  const getSectionIcon = (type: string) => {
    switch(type) {
      case 'hook': return <PlayCircle className="h-6 w-6" />;
      case 'concept': return <BookOpen className="h-6 w-6" />;
      case 'example': return <Lightbulb className="h-6 w-6" />;
      case 'guided_practice': return <HelpCircle className="h-6 w-6" />;
      case 'independent_practice': return <CheckCircle2 className="h-6 w-6" />;
      default: return <Sparkles className="h-6 w-6" />;
    }
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="student" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-indigo-50/50 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <div className="flex-1 flex flex-col items-center">
              <div className="w-full max-w-md space-y-1">
                <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">
                  <span className="truncate max-w-[200px]">{lesson.title}</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-1.5 bg-indigo-50" />
              </div>
            </div>
            <div className="flex items-center gap-2">
               <span className="hidden sm:inline text-xs font-bold text-slate-400">
                 PHẦN {currentSectionIdx + 1}/{lesson.sections.length}
               </span>
            </div>
          </header>
          
          <main className="flex-1 p-6 flex flex-col items-center max-w-4xl mx-auto w-full">
            <Card className="border-none shadow-2xl bg-white w-full rounded-[32px] overflow-hidden flex-1 flex flex-col mb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <CardHeader className="bg-indigo-600 text-white p-8">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                    {getSectionIcon(currentSection.type)}
                  </div>
                  <div>
                    <CardTitle className="font-headline text-2xl">
                      {currentSection.title}
                    </CardTitle>
                    <p className="text-indigo-100 text-xs font-medium uppercase tracking-wider mt-1">
                      {currentSection.type.replace('_', ' ')} • ~{currentSection.estimatedMinutes} phút
                    </p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-10 flex-1 overflow-y-auto">
                <div className="prose prose-indigo max-w-none prose-p:text-xl prose-p:leading-relaxed prose-p:text-slate-700 whitespace-pre-wrap">
                  {currentSection.content}
                </div>
                
                {/* AI Tutor Prompt for Current Section */}
                <div className="mt-12 p-6 bg-indigo-50 rounded-[24px] border border-indigo-100 flex items-center justify-between gap-6">
                  <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                      <Sparkles className="h-6 w-6 text-indigo-500" />
                    </div>
                    <div>
                      <p className="font-bold text-indigo-900">Bạn gặp khó khăn?</p>
                      <p className="text-sm text-indigo-600">Đừng lo, Kiddio luôn sẵn sàng giải thích thêm cho bạn!</p>
                    </div>
                  </div>
                  <Button variant="outline" asChild className="rounded-full border-indigo-200 text-indigo-600 bg-white hover:bg-indigo-50 font-bold">
                    <Link href="/tutor"><MessageSquare className="mr-2 h-4 w-4" /> Hỏi Kiddio</Link>
                  </Button>
                </div>
              </CardContent>

              <CardFooter className="p-8 bg-slate-50 border-t flex justify-between items-center sticky bottom-0 z-10">
                <Button 
                  variant="ghost" 
                  onClick={handlePrev}
                  disabled={currentSectionIdx === 0}
                  className="rounded-full h-12 px-6 font-bold text-slate-500"
                >
                  <ChevronLeft className="mr-2 h-5 w-5" /> Quay lại
                </Button>

                <div className="flex items-center gap-4">
                   <Button 
                    onClick={handleNext}
                    className="rounded-full h-14 px-10 bg-indigo-600 shadow-xl shadow-indigo-100 font-bold text-lg hover:scale-105 transition-transform"
                  >
                    {currentSectionIdx === lesson.sections.length - 1 ? 'Hoàn thành' : 'Tiếp theo'} 
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
