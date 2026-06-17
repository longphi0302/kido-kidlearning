"use client"

import React, { useState, useEffect, use } from 'react'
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
  PlayCircle,
  FileQuestion,
  Book,
  ArrowRight
} from 'lucide-react'
import { generatePersonalizedLesson, type GenerateLessonOutput } from '@/ai/flows/generate-personalized-lesson-flow'
import { generatePersonalizedStoryFlow } from '@/ai/flows/generate-personalized-story-flow'
import Link from 'next/link'
import { toast } from '@/hooks/use-toast'
import { Badge } from '@/components/ui/badge'

export default function LessonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Giải nén params theo chuẩn Next.js 15 Client Component
  const resolvedParams = use(params);
  const lessonId = resolvedParams.id;

  const [lesson, setLesson] = useState<GenerateLessonOutput | null>(null)
  const [story, setStory] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [currentSectionIdx, setCurrentSectionIdx] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [showStory, setShowStory] = useState(false)

  useEffect(() => {
    async function loadContent() {
      try {
        // Giả lập lấy dữ liệu từ Tầng 4 (Student Brain)
        const studentBrain = {
          name: "Minh Khai",
          dna: { dna_type: "Visual Story Explorer", visual: 0.9, loves_stories: 0.8 },
          preferences: { favorite_character: "Doraemon", favorite_topics: ["Nấu ăn"] },
          skill_mastery: { score: 0.2 },
          error_patterns: "Quên giữ nguyên mẫu số"
        };
        
        // Giả lập lấy ngữ cảnh tri thức từ Tầng 2 (Knowledge Base)
        const knowledgeUnit = { 
          id: "ku_045", 
          name: 'Cộng phân số cùng mẫu', 
          content: 'Muốn cộng hai phân số cùng mẫu số, ta cộng hai tử số và giữ nguyên mẫu số.' 
        };

        // Gọi đồng thời Lesson Generator và Story Generator (Tầng 5)
        const [lessonData, storyData] = await Promise.all([
          generatePersonalizedLesson({
            skillId: "skill_045",
            studentId: "student_001",
            lessonType: "new_concept",
            targetDuration: 20,
            knowledgeContext: [
              { ...knowledgeUnit, type: 'concept' },
              { type: 'example', name: 'Ví dụ 1', content: '1/4 + 2/4 = (1+2)/4 = 3/4' },
              { type: 'rule', name: 'Quy tắc vàng', content: 'Cộng tử, giữ mẫu.' }
            ],
            skillContext: {
              name: "Cộng phân số cùng mẫu",
              prerequisites: "Nhận biết phân số, So sánh phân số",
              unlocks: "Cộng phân số khác mẫu"
            },
            studentBrain
          }),
          generatePersonalizedStoryFlow({
            conceptId: "ku_045",
            studentId: "student_001",
            knowledgeUnit,
            studentBrain
          })
        ]);

        setLesson(lessonData)
        setStory(storyData)
      } catch (error) {
        console.error(error)
        toast({ variant: "destructive", title: "Lỗi hệ thống", description: "Kiddio không thể tạo nội dung cá nhân hóa ngay lúc này." })
      } finally {
        setLoading(false)
      }
    }
    loadContent()
  }, [])

  if (loading) return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#F9FAFF] space-y-6">
      <div className="relative">
        <div className="h-32 w-32 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin" />
        <Sparkles className="absolute inset-0 m-auto h-10 w-10 text-indigo-500 animate-pulse" />
      </div>
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-headline font-bold text-indigo-900">Đang khởi tạo Pipeline Tầng 5...</h2>
        <p className="text-slate-500">Đang đọc DNA của {lessonId === '1' ? 'Minh Khai' : 'bạn'} và soạn câu chuyện bài học.</p>
      </div>
    </div>
  )

  if (!lesson) return (
     <div className="h-screen flex items-center justify-center">
        <Card className="p-8 text-center space-y-4">
           <h3 className="font-bold text-xl">Không tìm thấy bài học.</h3>
           <Button asChild className="rounded-full"><Link href="/dashboard">Về Trang chủ</Link></Button>
        </Card>
     </div>
  )

  const currentSection = lesson.sections[currentSectionIdx]
  const progress = ((currentSectionIdx + 1) / lesson.sections.length) * 100

  const handleNext = () => {
    if (currentSectionIdx < lesson.sections.length - 1) {
      setCurrentSectionIdx(prev => prev + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setCompleted(true)
    }
  }

  const handlePrev = () => {
    setCurrentSectionIdx(prev => Math.max(0, prev - 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (completed) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#F9FAFF] p-6">
        <Card className="max-w-md w-full border-none shadow-2xl bg-white text-center p-10 space-y-6 rounded-[32px]">
          <div className="relative">
             <Trophy className="h-24 w-24 text-emerald-600 mx-auto animate-bounce" />
             <div className="absolute -top-2 -right-2 bg-amber-400 text-white text-xs font-bold px-2 py-1 rounded-full">+50 XP</div>
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold">Tuyệt vời!</h2>
            <p className="text-slate-500">Bạn đã hoàn thành bài học cá nhân hóa: <br/><span className="font-bold text-slate-800 text-lg">{lesson.title}</span></p>
          </div>
          <div className="pt-4 flex flex-col gap-3">
            <Button asChild className="rounded-full h-14 bg-indigo-600 font-bold text-lg shadow-lg shadow-indigo-100 group">
              <Link href={`/lessons/${lessonId}/quiz`}>
                Làm bài luyện tập Adaptive <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button variant="ghost" asChild className="rounded-full h-12 text-slate-500">
              <Link href="/dashboard">Quay lại Trang chủ</Link>
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="student" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-4 px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger />
            <div className="flex-1 max-w-2xl mx-auto space-y-1">
                <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                   <span>Phần {currentSectionIdx + 1}/{lesson.sections.length}</span>
                   <span>{Math.round(progress)}% Hoàn thành</span>
                </div>
                <Progress value={progress} className="h-1.5 bg-indigo-50" />
            </div>
            <Button variant="ghost" size="icon" className="rounded-full text-indigo-600 hover:bg-indigo-50 h-10 w-10">
               <MessageSquare className="h-5 w-5" />
            </Button>
          </header>
          
          <main className="flex-1 p-6 flex flex-col items-center max-w-4xl mx-auto w-full">
            <Card className="border-none shadow-xl bg-white w-full rounded-[32px] overflow-hidden flex-1 flex flex-col mb-10">
              <CardHeader className="bg-indigo-600 text-white p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                   <BookOpen className="h-32 w-32" />
                </div>
                <div className="space-y-1 relative z-10">
                  <Badge className="bg-white/20 text-white border-none uppercase text-[10px] mb-2">{currentSection.type.replace('_', ' ')}</Badge>
                  <CardTitle className="font-headline text-3xl">
                    {currentSection.title}
                  </CardTitle>
                </div>
                {currentSection.type === 'hook' && story && (
                  <Button variant="secondary" onClick={() => setShowStory(!showStory)} className="mt-6 rounded-full bg-white/20 border-white/30 text-white hover:bg-white/40 backdrop-blur-md relative z-10 w-fit font-bold">
                    {showStory ? <><BookOpen className="h-4 w-4 mr-2" /> Quay lại bài học</> : <><Sparkles className="h-4 w-4 mr-2" /> Đọc truyện Doraemon (Cá nhân hóa)</>}
                  </Button>
                )}
              </CardHeader>
              
              <CardContent className="p-10 flex-1 overflow-y-auto">
                {showStory && currentSection.type === 'hook' ? (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="text-center space-y-4">
                       <h3 className="text-4xl font-headline font-bold text-indigo-900 leading-tight">{story.title}</h3>
                       <div className="h-1 w-20 bg-indigo-100 mx-auto rounded-full" />
                    </div>
                    <div className="prose prose-indigo max-w-none text-xl leading-relaxed text-slate-700 italic border-l-4 border-indigo-200 pl-8 py-2">
                      {story.content}
                    </div>
                    <div className="bg-amber-50 p-8 rounded-[32px] border border-amber-100 shadow-sm">
                       <div className="flex items-center gap-3 mb-4">
                          <div className="h-10 w-10 rounded-full bg-amber-400 flex items-center justify-center text-white">
                             <Lightbulb className="h-6 w-6" />
                          </div>
                          <p className="font-bold text-amber-800 text-lg">Bài học rút ra:</p>
                       </div>
                       <p className="text-amber-700 text-lg leading-relaxed">{story.moral}</p>
                    </div>
                  </div>
                ) : (
                  <div className="animate-in fade-in duration-300">
                    <div className="prose prose-indigo max-w-none text-xl leading-relaxed text-slate-700 whitespace-pre-wrap">
                      {currentSection.content}
                    </div>
                    {currentSection.exercises && currentSection.exercises.length > 0 && (
                       <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="font-bold text-slate-400 text-xs uppercase tracking-widest mb-4">Thực hành nhanh (Interactive)</p>
                          <div className="space-y-4">
                             <p className="font-medium text-slate-800">Hãy thử áp dụng quy tắc vừa học để giải bài tập nhỏ bên dưới nhé!</p>
                             <Button variant="outline" className="rounded-full border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-bold">Bắt đầu tương tác</Button>
                          </div>
                       </div>
                    )}
                  </div>
                )}
              </CardContent>

              <CardFooter className="p-8 bg-slate-50 border-t flex justify-between items-center sticky bottom-0 z-20">
                <Button variant="ghost" onClick={handlePrev} disabled={currentSectionIdx === 0} className="rounded-full h-12 font-bold px-6">
                  Quay lại
                </Button>
                <Button onClick={handleNext} className="rounded-full h-14 px-12 bg-indigo-600 shadow-xl shadow-indigo-100 font-bold text-lg hover:scale-105 transition-all">
                  {currentSectionIdx === lesson.sections.length - 1 ? 'Hoàn thành bài học' : 'Tiếp tục phần sau'} 
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </CardFooter>
            </Card>
          </main>
        </SidebarInset>
        
        {/* Floating AI Tutor helper */}
        <div className="fixed bottom-6 right-6 z-50">
           <Button asChild size="icon" className="h-16 w-16 rounded-full bg-white text-indigo-600 shadow-2xl border border-indigo-100 hover:bg-indigo-50 group">
              <Link href="/tutor">
                 <MessageSquare className="h-8 w-8 group-hover:scale-110 transition-transform" />
                 <span className="sr-only">Hỏi Kiddio</span>
              </Link>
           </Button>
        </div>
      </div>
    </SidebarProvider>
  )
}
