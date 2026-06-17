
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
  Lightbulb,
  Sparkles,
  RefreshCw,
  Home
} from 'lucide-react'
import { generateAdaptiveQuizFlow, type GenerateQuizOutput } from '@/ai/flows/generate-adaptive-quiz-flow'
import Link from 'next/link'
import { toast } from '@/hooks/use-toast'
import { Badge } from '@/components/ui/badge'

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
        // Tích hợp đầy đủ pipeline:
        // Đọc T3 (Skill), T4 (Brain) để gọi T5 (Generator)
        const data = await generateAdaptiveQuizFlow({
          skillIds: ["skill_045"],
          studentId: "student_001",
          quizMode: "adaptive",
          difficultyDistribution: { easy: 20, medium: 60, hard: 20 },
          knowledgeContext: [
            { type: 'exercise', name: 'Bài 1', content: 'Tính 2/5 + 1/5', difficulty: 1 },
            { type: 'exercise', name: 'Bài 2', content: 'Minh ăn 1/4 cái bánh, Nobita ăn 2/4. Tổng cộng là bao nhiêu?', difficulty: 2 },
            { type: 'rule', name: 'Quy tắc cộng', content: 'Giữ nguyên mẫu số, cộng các tử số.' }
          ],
          studentBrain: {
            skill_mastery: { score: 0.4 },
            error_patterns: "Hay cộng cả mẫu số",
            dna: { dna_type: "Visual Story Explorer" }
          }
        })
        setQuiz(data)
      } catch (err) {
        toast({ variant: "destructive", title: "Lỗi chuẩn bị bài tập", description: "Vui lòng thử lại sau giây lát." })
      } finally {
        setLoading(false)
      }
    }
    loadQuiz()
  }, [])

  if (loading) return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#F9FAFF] space-y-6">
       <div className="flex gap-2">
          <div className="h-4 w-4 rounded-full bg-indigo-600 animate-bounce [animation-delay:-0.3s]" />
          <div className="h-4 w-4 rounded-full bg-indigo-500 animate-bounce [animation-delay:-0.15s]" />
          <div className="h-4 w-4 rounded-full bg-indigo-400 animate-bounce" />
       </div>
       <div className="text-center">
          <h2 className="text-2xl font-headline font-bold text-indigo-900">Kiddio đang tạo bài tập thích ứng (Adaptive)</h2>
          <p className="text-slate-500">Đang chọn lọc câu hỏi từ Tầng 2 dựa trên kết quả bài học vừa rồi.</p>
       </div>
    </div>
  )

  if (!quiz) return (
     <div className="h-screen flex items-center justify-center bg-[#F9FAFF]">
        <Card className="p-8 text-center space-y-4 border-none shadow-xl rounded-3xl">
           <h3 className="font-bold text-xl">Không thể khởi tạo bài tập.</h3>
           <Button onClick={() => window.location.reload()} className="rounded-full bg-indigo-600">Thử lại</Button>
        </Card>
     </div>
  )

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
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setCompleted(true)
    }
  }

  if (completed) {
    const accuracy = Math.round((score / quiz.questions.length) * 100);
    return (
      <div className="h-screen flex items-center justify-center bg-[#F9FAFF] p-6">
        <Card className="max-w-md w-full border-none shadow-2xl text-center p-10 space-y-8 rounded-[40px] bg-white">
          <div className="space-y-4">
            <div className="h-24 w-24 bg-indigo-50 rounded-full flex items-center justify-center mx-auto">
               <Trophy className="h-12 w-12 text-amber-500 animate-pulse" />
            </div>
            <h2 className="text-3xl font-headline font-bold text-indigo-900">Hoàn thành thử thách!</h2>
          </div>
          
          <div className="bg-slate-50 p-8 rounded-3xl space-y-4">
            <div className="text-6xl font-headline font-bold text-indigo-600">{accuracy}%</div>
            <div className="space-y-1">
               <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Độ chính xác thích ứng</p>
               <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold text-sm">
                  <Zap className="h-4 w-4 fill-emerald-600" /> +120 XP nhận được
               </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
             <Button asChild className="rounded-full h-14 bg-indigo-600 font-bold text-lg shadow-xl shadow-indigo-100 hover:scale-105 transition-all">
               <Link href="/dashboard"><Home className="mr-2 h-5 w-5" /> Về Trang chủ</Link>
             </Button>
             <Button variant="ghost" onClick={() => window.location.reload()} className="rounded-full h-12 text-slate-500 font-bold">
               <RefreshCw className="mr-2 h-4 w-4" /> Làm lại bài tập khác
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
            <div className="flex-1 max-w-xl mx-auto">
               <Progress value={progress} className="h-2 bg-indigo-50" />
            </div>
            <div className="text-[10px] font-bold text-indigo-400 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-tighter">
               CÂU {currentIdx + 1}/{quiz.questions.length}
            </div>
          </header>

          <main className="p-6 max-w-3xl mx-auto w-full space-y-8 pb-20">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                    <Badge className="bg-purple-100 text-purple-600 border-none uppercase text-[10px] px-3 py-1 font-bold">Cấp độ {currentQuestion.difficulty}</Badge>
                    <Badge variant="outline" className="text-slate-400 border-slate-200 uppercase text-[10px] px-3 py-1 font-bold">Adaptive Engine</Badge>
                 </div>
                 {showFeedback && (
                    <div className={currentQuestion.correctAnswer === selectedAnswer ? "text-emerald-600 font-bold text-sm" : "text-rose-600 font-bold text-sm"}>
                       {currentQuestion.correctAnswer === selectedAnswer ? "CHÍNH XÁC!" : "CHƯA ĐÚNG"}
                    </div>
                 )}
              </div>
              
              <Card className="border-none shadow-xl rounded-[40px] overflow-hidden bg-white">
                <CardHeader className="p-10 pb-6 text-center">
                  <CardTitle className="text-3xl font-headline leading-tight text-slate-800">
                    {currentQuestion.questionText}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="p-10 pt-0 space-y-4">
                  {currentQuestion.options?.map((opt, i) => {
                    const isCorrect = opt === currentQuestion.correctAnswer;
                    const isSelected = opt === selectedAnswer;
                    return (
                      <Button
                        key={i}
                        variant="outline"
                        className={`w-full h-auto p-6 justify-start text-left text-xl rounded-3xl border-2 transition-all duration-300 ${
                          showFeedback 
                            ? isCorrect 
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-inner' 
                              : isSelected ? 'border-rose-500 bg-rose-50 text-rose-800 shadow-inner' : 'opacity-40 grayscale-[0.5]'
                            : 'hover:border-indigo-600 hover:bg-indigo-50 border-slate-100 text-slate-700 hover:scale-[1.02]'
                        }`}
                        onClick={() => handleAnswer(opt)}
                        disabled={showFeedback}
                      >
                        <div className={`h-10 w-10 rounded-2xl flex items-center justify-center mr-6 shrink-0 font-bold text-lg transition-colors ${
                           showFeedback && isCorrect ? "bg-emerald-500 text-white" :
                           showFeedback && isSelected && !isCorrect ? "bg-rose-500 text-white" :
                           "bg-slate-100 text-slate-500"
                        }`}>
                          {String.fromCharCode(65 + i)}
                        </div>
                        <span className="flex-1 font-medium">{opt}</span>
                        {showFeedback && isCorrect && <CheckCircle2 className="ml-4 h-8 w-8 text-emerald-600" />}
                        {showFeedback && isSelected && !isCorrect && <XCircle className="ml-4 h-8 w-8 text-rose-600" />}
                      </Button>
                    )
                  })}
                </CardContent>

                {showFeedback && (
                  <CardFooter className="p-0 border-t bg-slate-50/80 backdrop-blur-sm flex flex-col items-start animate-in slide-in-from-bottom-2">
                    <div className="p-10 w-full space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-indigo-100 flex items-center justify-center shrink-0 shadow-sm">
                           <Lightbulb className="h-6 w-6 text-indigo-600" />
                        </div>
                        <div className="space-y-1">
                          <p className="font-bold text-slate-800 text-lg">Giải thích từ Kiddio:</p>
                          <p className="text-slate-600 leading-relaxed text-lg">{currentQuestion.explanation}</p>
                        </div>
                      </div>
                      <Button onClick={handleNext} className="w-full h-16 rounded-full bg-indigo-600 font-bold text-xl shadow-2xl shadow-indigo-100 hover:scale-105 transition-all">
                        {currentIdx === quiz.questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo"} <ArrowRight className="ml-2 h-6 w-6" />
                      </Button>
                    </div>
                  </CardFooter>
                )}
              </Card>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
