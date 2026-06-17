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
  PlayCircle,
  FileQuestion,
  Book
} from 'lucide-react'
import { generatePersonalizedLesson, type GenerateLessonOutput } from '@/ai/flows/generate-personalized-lesson-flow'
import { generatePersonalizedStoryFlow } from '@/ai/flows/generate-personalized-story-flow'
import { StateWrapper } from '@/components/shared/StateWrapper'
import Link from 'next/link'
import { toast } from '@/hooks/use-toast'
import { Badge } from '@/components/ui/badge'

export default function LessonDetailPage({ params }: { params: { id: string } }) {
  const [lesson, setLesson] = useState<GenerateLessonOutput | null>(null)
  const [story, setStory] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [currentSectionIdx, setCurrentSectionIdx] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [showStory, setShowStory] = useState(false)

  useEffect(() => {
    async function loadContent() {
      try {
        const studentBrain = {
          name: "Minh Khai",
          dna: { dna_type: "Visual Story Explorer", visual: 0.9, loves_stories: 0.8 },
          preferences: { favorite_character: "Doraemon", favorite_topics: ["Nấu ăn"] },
          skill_mastery: { score: 0.2 },
          error_patterns: "Quên giữ nguyên mẫu số"
        };
        const knowledgeUnit = { 
          id: "ku_045", 
          name: 'Cộng phân số cùng mẫu', 
          content: 'Muốn cộng hai phân số cùng mẫu số, ta cộng hai tử số và giữ nguyên mẫu số.' 
        };

        const [lessonData, storyData] = await Promise.all([
          generatePersonalizedLesson({
            skillId: "skill_045",
            studentId: "student_001",
            lessonType: "new_concept",
            targetDuration: 20,
            knowledgeContext: [
              { ...knowledgeUnit, type: 'concept' },
              { type: 'example', name: 'Ví dụ 1', content: '1/4 + 2/4 = (1+2)/4 = 3/4' }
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
        toast({ variant: "destructive", title: "Lỗi hệ thống", description: "Không thể tạo bài học cá nhân hóa." })
      } finally {
        setLoading(false)
      }
    }
    loadContent()
  }, [])

  if (loading) return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#F9FAFF] space-y-4">
      <div className="relative">
        <div className="h-24 w-24 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin" />
        <Sparkles className="absolute inset-0 m-auto h-8 w-8 text-indigo-500 animate-pulse" />
      </div>
      <h2 className="text-2xl font-headline font-bold text-indigo-900">Kiddio đang soạn bài học cá nhân hóa...</h2>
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

  if (completed) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#F9FAFF] p-6">
        <Card className="max-w-md w-full border-none shadow-2xl bg-white text-center p-10 space-y-6 rounded-[32px]">
          <Trophy className="h-24 w-24 text-emerald-600 mx-auto animate-bounce" />
          <h2 className="text-3xl font-headline font-bold">Tuyệt vời!</h2>
          <p className="text-slate-500">Bạn đã hoàn thành bài học: <br/><span className="font-bold text-slate-800">{lesson.title}</span></p>
          <div className="pt-4 flex flex-col gap-3">
            <Button asChild className="rounded-full h-14 bg-indigo-600 font-bold text-lg">
              <Link href={`/lessons/${params.id}/quiz`}>Làm bài luyện tập Adaptive</Link>
            </Button>
            <Button variant="ghost" asChild className="rounded-full h-12 text-slate-500">
              <Link href="/dashboard">Về Trang chủ</Link>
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
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger />
            <div className="flex-1 flex flex-col items-center">
              <div className="w-full max-w-md space-y-1">
                <Progress value={progress} className="h-1.5 bg-indigo-50" />
              </div>
            </div>
          </header>
          
          <main className="flex-1 p-6 flex flex-col items-center max-w-4xl mx-auto w-full">
            <Card className="border-none shadow-2xl bg-white w-full rounded-[32px] overflow-hidden flex-1 flex flex-col mb-20">
              <CardHeader className="bg-indigo-600 text-white p-8">
                <CardTitle className="font-headline text-2xl flex items-center gap-3">
                  {currentSection.title}
                </CardTitle>
                {currentSection.type === 'hook' && story && (
                  <Button variant="secondary" size="sm" onClick={() => setShowStory(!showStory)} className="mt-4 rounded-full bg-white/20 border-white/30 text-white hover:bg-white/30">
                    <Book className="h-4 w-4 mr-2" /> {showStory ? 'Xem lý thuyết' : 'Đọc câu chuyện cá nhân hóa'}
                  </Button>
                )}
              </CardHeader>
              
              <CardContent className="p-10 flex-1 overflow-y-auto">
                {showStory && currentSection.type === 'hook' ? (
                  <div className="space-y-6">
                    <h3 className="text-3xl font-headline font-bold text-indigo-900 border-b pb-4">{story.title}</h3>
                    <div className="prose prose-indigo max-w-none text-xl leading-relaxed text-slate-700 italic">
                      {story.content}
                    </div>
                    <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 mt-8">
                       <p className="font-bold text-amber-800 flex items-center gap-2"><Lightbulb className="h-5 w-5" /> Bài học từ câu chuyện:</p>
                       <p className="text-amber-700 mt-2">{story.moral}</p>
                    </div>
                  </div>
                ) : (
                  <div className="prose prose-indigo max-w-none text-xl leading-relaxed text-slate-700 whitespace-pre-wrap">
                    {currentSection.content}
                  </div>
                )}
              </CardContent>

              <CardFooter className="p-8 bg-slate-50 border-t flex justify-between items-center sticky bottom-0 z-10">
                <Button variant="ghost" onClick={() => setCurrentSectionIdx(prev => Math.max(0, prev - 1))} disabled={currentSectionIdx === 0} className="rounded-full h-12 font-bold">
                  Quay lại
                </Button>
                <Button onClick={handleNext} className="rounded-full h-14 px-10 bg-indigo-600 shadow-xl font-bold text-lg">
                  {currentIdx === lesson.sections.length - 1 ? 'Hoàn thành' : 'Tiếp theo'} 
                </Button>
              </CardFooter>
            </Card>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
