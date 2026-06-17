"use client"

import React, { useState, useEffect } from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  ArrowRight, 
  Trophy, 
  Clock,
  Zap,
  Lightbulb
} from 'lucide-react'
import { generateAdaptiveQuizFlow, type GenerateQuizOutput } from '@/ai/flows/generate-adaptive-quiz-flow'
import Link from 'next/link'
import { toast } from '@/hooks/use-toast'

export default function QuizPage({ params }: { params: { id: string } }) {
  const [quiz, setQuiz] = useState<GenerateQuizOutput | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    async function loadQuiz() {
      try {
        // Giả lập lấy context từ pipeline T2, T3, T4
        const data = await generateAdaptiveQuizFlow({
          skillIds: ["skill_045"],
          studentId: "student_001",
          quizMode: "adaptive",
          difficultyDistribution: { easy: 20, medium: 60, hard: 20 },
          knowledgeContext: [
            { type: 'exercise', name: 'BT Cộng phân số', content: 'Tính 1/4 + 2/4', difficulty: 1 },
            { type: 'rule', name: 'Quy tắc cộng', content: 'Cộng tử giữ nguyên mẫu' }
          ],
          studentBrain: {
            skill_mastery: { score: 0.4 },
            error_patterns: "Hay cộng cả mẫu số",
            dna: { dna_type: "Visual Story Explorer" }
          }
        })
        setQuiz(data)
      } catch (err) {
        toast({ variant: "destructive", title: "Lỗi tạo bài tập" })
      } finally {
        setLoading(false)
      }
    }
    loadQuiz()
  }, [])

  if (loading) return <div className="h-screen flex items-center justify-center">Đang chuẩn bị câu hỏi thích ứng...</div>
  if (!quiz) return <div>Không tìm thấy bài tập.</div>

  const currentQuestion = quiz.questions[currentIdx]
  const progress = ((currentIdx + 1) / quiz.questions.length) * 100

  const handleAnswer = (answer: string) => {
    if (showFeedback) return
    setSelectedAnswer(answer)
    setShowFeedback(true)
    if (answer === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1)
    }
  }

  const handleNext = () => {
    if (currentIdx < quiz.questions.length - 1) {
      setCurrentIdx(prev => prev + 1)
      setSelectedAnswer(null)
      setShowFeedback(false)
    } else {
      setCompleted(true)
    }
  }

  if (completed) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#F9FAFF] p-6">
        <Card className="max-w-md w-full border-none shadow-2xl text-center p-10 space-y-6 rounded-[32px]">
          <Trophy className="h-20 w-20 text-amber-500 mx-auto animate-bounce" />
          <h2 className="text-3xl font-headline font-bold">Hoàn thành!</h2>
          <div className="bg-indigo-50 p-6 rounded-2xl">
            <div className="text-5xl font-bold text-indigo-600">{Math.round((score / quiz.questions.length) * 100)}%</div>
            <p className="text-indigo-400 font-bold uppercase mt-2">Điểm chính xác</p>
          </div>
          <div className="flex flex-col gap-3">
             <Button asChild className="rounded-full h-14 bg-indigo-600 font-bold text-lg">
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
          <header className="flex h-16 shrink-0 items-center gap-4 px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger />
            <div className="flex-1">
               <Progress value={progress} className="h-2 bg-indigo-50" />
            </div>
            <div className="text-xs font-bold text-slate-400">CÂU {currentIdx + 1}/{quiz.questions.length}</div>
          </header>

          <main className="p-6 max-w-3xl mx-auto w-full space-y-8">
            <Card className="border-none shadow-xl rounded-[32px] overflow-hidden bg-white">
              <CardHeader className="p-8 pb-4">
                <div className="flex items-center gap-2 mb-4">
                   <Badge className="bg-purple-100 text-purple-600 border-none uppercase text-[10px]">Cấp độ {currentQuestion.difficulty}</Badge>
                   <Badge variant="outline" className="text-slate-400 border-slate-200 uppercase text-[10px]">Adaptive</Badge>
                </div>
                <CardTitle className="text-2xl font-headline leading-relaxed">
                  {currentQuestion.questionText}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="p-8 pt-4 space-y-4">
                {currentQuestion.options?.map((opt, i) => {
                  const isCorrect = opt === currentQuestion.correctAnswer;
                  const isSelected = opt === selectedAnswer;
                  return (
                    <Button
                      key={i}
                      variant="outline"
                      className={`w-full h-auto p-5 justify-start text-left text-lg rounded-2xl border-2 transition-all ${
                        showFeedback 
                          ? isCorrect 
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700' 
                            : isSelected ? 'border-rose-500 bg-rose-50 text-rose-700' : 'opacity-50'
                          : 'hover:border-indigo-600 hover:bg-indigo-50'
                      }`}
                      onClick={() => handleAnswer(opt)}
                      disabled={showFeedback}
                    >
                      <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center mr-4 shrink-0 font-bold text-slate-500">
                        {String.fromCharCode(65 + i)}
                      </div>
                      {opt}
                      {showFeedback && isCorrect && <CheckCircle2 className="ml-auto h-6 w-6 text-emerald-500" />}
                      {showFeedback && isSelected && !isCorrect && <XCircle className="ml-auto h-6 w-6 text-rose-500" />}
                    </Button>
                  )
                })}
              </CardContent>

              {showFeedback && (
                <CardFooter className="p-8 bg-slate-50 border-t flex flex-col items-start gap-4">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                       <Lightbulb className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Giải thích:</p>
                      <p className="text-slate-600 leading-relaxed">{currentQuestion.explanation}</p>
                    </div>
                  </div>
                  <Button onClick={handleNext} className="w-full h-14 rounded-full bg-indigo-600 font-bold text-lg shadow-xl shadow-indigo-100">
                    Tiếp theo <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </CardFooter>
              )}
            </Card>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
