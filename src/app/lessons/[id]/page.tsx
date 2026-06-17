
"use client"

import React, { useState, useEffect } from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ChevronLeft, ChevronRight, CheckCircle2, Lightbulb, MessageSquare } from 'lucide-react'
import { generatePersonalizedLesson, type GeneratePersonalizedLessonOutput } from '@/ai/flows/generate-personalized-lesson-flow'
import { StateWrapper } from '@/components/shared/StateWrapper'
import Link from 'next/link'

export default function LessonDetailPage({ params }: { params: { id: string } }) {
  const [lesson, setLesson] = useState<GeneratePersonalizedLessonOutput | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    async function loadLesson() {
      try {
        // In a real app, we'd fetch lesson metadata and student profile first
        const data = await generatePersonalizedLesson({
          topic: "Phân số cơ bản (Fractions)",
          gradeLevel: "Lớp 3",
          lessonType: "Cá nhân hóa",
          durationMinutes: "15",
          studentLearningDNA: {
            visualLearning: true,
            auditoryLearning: false,
            readingLearning: true,
            kinestheticLearning: false,
            lovesStories: true,
            lovesChallenges: true,
            lovesGames: true,
            lovesCollaboration: false,
            favoriteCharacter: "Captain Math",
            favoriteTopics: ["Vũ trụ", "Robot"]
          },
          studentBrain: {
            strongSkills: ["Cộng trừ phạm vi 100"],
            weakSkills: ["Khái niệm phần bằng nhau"],
            commonMistakes: ["Quên so sánh kích thước các phần"],
            learningPace: "average"
          }
        })
        setLesson(data)
      } catch (error) {
        console.error("AI Lesson generation failed", error)
      } finally {
        setLoading(false)
      }
    }
    loadLesson()
  }, [])

  const steps = lesson ? [
    { title: 'Giới thiệu', content: lesson.hook },
    ...lesson.conceptsIntroduced.map(c => ({ title: c.name, content: c.explanation, aid: c.visualAidDescription })),
    ...lesson.examples.map((ex, i) => ({ title: `Ví dụ ${i+1}`, content: ex.description, solution: ex.solution })),
    { title: 'Tổng kết', content: lesson.summary }
  ] : []

  const isLastStep = currentStep === steps.length - 1

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="student" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-indigo-50/50 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <Button variant="ghost" asChild size="sm" className="ml-2 text-slate-500">
              <Link href="/lessons"><ChevronLeft className="h-4 w-4 mr-1" /> Quay lại</Link>
            </Button>
            <div className="flex-1 flex justify-center px-4">
              <div className="w-full max-w-xs space-y-1">
                <div className="flex justify-between text-[10px] font-bold text-slate-400">
                  <span>BÀI HỌC: {lesson?.title || 'Đang tải...'}</span>
                  <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
                </div>
                <Progress value={((currentStep + 1) / steps.length) * 100} className="h-1.5 bg-indigo-50" />
              </div>
            </div>
          </header>
          
          <main className="flex-1 p-6 flex flex-col items-center justify-center max-w-4xl mx-auto w-full">
            <StateWrapper state={loading ? 'loading' : 'loaded'}>
              {lesson && (
                <Card className="border-none shadow-2xl bg-white w-full rounded-3xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <CardHeader className="bg-indigo-600 text-white p-8">
                    <CardTitle className="font-headline text-2xl flex items-center gap-3">
                      <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                      {steps[currentStep].title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="text-xl leading-relaxed text-slate-700 whitespace-pre-wrap">
                      {steps[currentStep].content}
                    </div>

                    {/* AI Visual Aid Description */}
                    {'aid' in steps[currentStep] && (
                      <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 flex gap-4">
                        <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center shrink-0">
                          <Lightbulb className="h-6 w-6 text-indigo-500" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Mô tả hình ảnh hỗ trợ</p>
                          <p className="text-sm text-indigo-900 mt-1 italic">{(steps[currentStep] as any).aid}</p>
                        </div>
                      </div>
                    )}

                    {/* AI Solution for Examples */}
                    {'solution' in steps[currentStep] && (
                      <div className="mt-8 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                        <p className="text-xs font-bold text-emerald-600 uppercase mb-2">Lời giải chi tiết</p>
                        <p className="text-emerald-900 leading-relaxed">{(steps[currentStep] as any).solution}</p>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="p-8 border-t flex justify-between gap-4">
                    <Button 
                      variant="outline" 
                      onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                      disabled={currentStep === 0}
                      className="rounded-full h-12 px-6"
                    >
                      <ChevronLeft className="mr-2 h-4 w-4" /> Quay lại
                    </Button>

                    <div className="flex gap-2">
                      <Button variant="secondary" asChild className="rounded-full h-12 px-4 bg-purple-50 text-purple-600 hover:bg-purple-100 border-none">
                        <Link href="/tutor">
                          <MessageSquare className="mr-2 h-4 w-4" /> Hỏi Kiddio
                        </Link>
                      </Button>
                      
                      {isLastStep ? (
                        <Button asChild className="rounded-full h-12 px-8 bg-indigo-600 shadow-xl shadow-indigo-100 font-bold">
                          <Link href="/lessons">Hoàn thành bài học</Link>
                        </Button>
                      ) : (
                        <Button 
                          onClick={() => setCurrentStep(prev => Math.min(steps.length - 1, prev + 1))}
                          className="rounded-full h-12 px-8 bg-indigo-600 shadow-xl shadow-indigo-100 font-bold"
                        >
                          Tiếp theo <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </CardFooter>
                </Card>
              )}
            </StateWrapper>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
