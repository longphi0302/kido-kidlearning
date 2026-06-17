
"use client"

import React, { useState } from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sparkles, FilePlus, Loader2, Save, Printer, Share2, CheckCircle2 } from 'lucide-react'
import { generateLessonPlan, type GenerateLessonPlanOutput } from '@/ai/flows/generate-lesson-plan-flow'
import { toast } from '@/hooks/use-toast'

export default function LessonPlannerPage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<GenerateLessonPlanOutput | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    
    try {
      const data = await generateLessonPlan({
        topic: formData.get('topic') as string,
        subject: formData.get('subject') as string,
        grade: formData.get('grade') as string,
        durationMinutes: parseInt(formData.get('duration') as string),
        objectives: (formData.get('objectives') as string).split('\n').filter(o => o.trim())
      })
      setResult(data)
      toast({ title: "Đã soạn xong giáo án!", description: "AI đã hoàn thành bản thảo giáo án dựa trên yêu cầu của bạn." })
    } catch (error) {
      toast({ variant: "destructive", title: "Lỗi AI", description: "Không thể soạn bài vào lúc này." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="teacher" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2 text-xl">Smart Lesson Planner</h1>
          </header>
          
          <main className="p-6 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <Card className="border-none shadow-xl bg-white sticky top-24">
                <form onSubmit={handleSubmit}>
                  <CardHeader className="bg-indigo-600 text-white rounded-t-xl">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Sparkles className="h-5 w-5" /> Thiết lập AI
                    </CardTitle>
                    <CardDescription className="text-indigo-100">AI sẽ soạn giáo án chi tiết và đúng cấu trúc sư phạm.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                      <Label>Tên bài học / Chủ đề</Label>
                      <Input name="topic" placeholder="Ví dụ: Phân số cơ bản" required className="rounded-xl" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Môn học</Label>
                        <Select name="subject" defaultValue="Toán học">
                          <SelectTrigger className="rounded-xl">
                            <SelectValue placeholder="Chọn môn" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Toán học">Toán học</SelectItem>
                            <SelectItem value="Tiếng Việt">Tiếng Việt</SelectItem>
                            <SelectItem value="Tiếng Anh">Tiếng Anh</SelectItem>
                            <SelectItem value="Khoa học">Khoa học</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Khối lớp</Label>
                        <Select name="grade" defaultValue="Lớp 3">
                          <SelectTrigger className="rounded-xl">
                            <SelectValue placeholder="Chọn lớp" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Lớp 3">Lớp 3</SelectItem>
                            <SelectItem value="Lớp 4">Lớp 4</SelectItem>
                            <SelectItem value="Lớp 5">Lớp 5</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Thời lượng (phút)</Label>
                      <Input name="duration" type="number" defaultValue="40" className="rounded-xl" />
                    </div>
                    <div className="space-y-2">
                      <Label>Mục tiêu bài học (tùy chọn)</Label>
                      <Textarea name="objectives" placeholder="Mỗi mục tiêu một dòng..." className="rounded-xl min-h-[100px]" />
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 bg-slate-50 rounded-b-xl border-t">
                    <Button type="submit" className="w-full rounded-full h-12 bg-indigo-600 font-bold shadow-lg" disabled={loading}>
                      {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Đang soạn bài...</> : <><FilePlus className="mr-2 h-4 w-4" /> Soạn giáo án AI</>}
                    </Button>
                  </CardFooter>
                </form>
              </Card>
            </div>

            <div className="lg:col-span-2">
              {result ? (
                <Card className="border-none shadow-xl bg-white rounded-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4">
                  <header className="p-8 bg-slate-50 border-b flex justify-between items-center">
                    <div>
                      <h2 className="text-3xl font-headline font-bold text-indigo-900">{result.title}</h2>
                      <p className="text-slate-500 font-medium">{result.subject} • {result.grade} • {result.durationMinutes} phút</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" className="rounded-full"><Printer className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" className="rounded-full"><Share2 className="h-4 w-4" /></Button>
                      <Button className="rounded-full bg-emerald-600"><Save className="h-4 w-4 mr-2" /> Lưu giáo án</Button>
                    </div>
                  </header>
                  <CardContent className="p-10 space-y-10">
                    <section className="space-y-4">
                      <h3 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                        <div className="h-2 w-2 rounded-full bg-indigo-600" /> Mục tiêu bài học
                      </h3>
                      <ul className="space-y-2 list-disc pl-6 text-slate-600 text-lg leading-relaxed">
                        {result.objectives.map((obj, i) => <li key={i}>{obj}</li>)}
                      </ul>
                    </section>

                    <section className="space-y-4">
                      <h3 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                        <div className="h-2 w-2 rounded-full bg-indigo-600" /> Chuẩn bị
                      </h3>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="bg-indigo-50/50 p-6 rounded-2xl">
                          <p className="font-bold text-indigo-800 mb-2">Giáo viên:</p>
                          <ul className="text-sm space-y-1 text-slate-600">
                            {result.preparation.teacher.map((p, i) => <li key={i}>- {p}</li>)}
                          </ul>
                        </div>
                        <div className="bg-purple-50/50 p-6 rounded-2xl">
                          <p className="font-bold text-purple-800 mb-2">Học sinh:</p>
                          <ul className="text-sm space-y-1 text-slate-600">
                            {result.preparation.student.map((p, i) => <li key={i}>- {p}</li>)}
                          </ul>
                        </div>
                      </div>
                    </section>

                    <section className="space-y-6">
                      <h3 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                        <div className="h-2 w-2 rounded-full bg-indigo-600" /> Tiến trình dạy học
                      </h3>
                      <div className="space-y-6">
                        {result.teachingProcess.map((phase, i) => (
                          <div key={i} className="border-l-2 border-slate-100 pl-8 relative pb-2">
                             <div className="absolute -left-2 top-0 h-4 w-4 rounded-full bg-indigo-100 flex items-center justify-center">
                                <div className="h-2 w-2 rounded-full bg-indigo-600" />
                             </div>
                             <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-lg text-indigo-900">{phase.phase}</h4>
                                <Badge variant="secondary" className="bg-slate-100">{phase.durationMinutes} phút</Badge>
                             </div>
                             <ul className="space-y-2 text-slate-600 leading-relaxed">
                               {phase.activities.map((act, j) => <li key={j} className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-1" /> {act}</li>)}
                             </ul>
                          </div>
                        ))}
                      </div>
                    </section>
                  </CardContent>
                </Card>
              ) : (
                <div className="h-full min-h-[400px] border-2 border-dashed border-slate-200 rounded-[32px] flex flex-col items-center justify-center text-center p-12 bg-white">
                  <div className="h-20 w-20 rounded-full bg-indigo-50 flex items-center justify-center mb-6">
                    <Sparkles className="h-10 w-10 text-indigo-200" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-400">Chưa có giáo án nào được soạn</h3>
                  <p className="text-slate-300 max-w-sm mt-2">Nhập thông tin bên trái và nhấn "Soạn giáo án AI" để bắt đầu quy trình sáng tạo.</p>
                </div>
              )}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
