
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { PieChart as PieIcon, TrendingUp, Users, BookOpen } from 'lucide-react'

const performanceData = [
  { name: 'Tuần 1', score: 65, engagement: 40 },
  { name: 'Tuần 2', score: 72, engagement: 55 },
  { name: 'Tuần 3', score: 68, engagement: 70 },
  { name: 'Tuần 4', score: 85, engagement: 85 },
]

const subjectMastery = [
  { name: 'Toán học', value: 85 },
  { name: 'Tiếng Việt', value: 70 },
  { name: 'Tiếng Anh', value: 60 },
  { name: 'Khoa học', value: 45 },
]

const COLORS = ['#5850EC', '#8B5CF6', '#10B981', '#F59E0B'];

export default function AnalyticsPage() {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="teacher" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2 text-xl">Báo cáo & Phân tích</h1>
          </header>
          
          <main className="p-6 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-none shadow-sm bg-white p-6 space-y-2">
                <div className="flex justify-between items-start">
                   <div className="h-10 w-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                      <Users className="h-5 w-5" />
                   </div>
                   <div className="text-emerald-500 font-bold text-xs">+12%</div>
                </div>
                <div className="text-3xl font-bold">85%</div>
                <div className="text-xs text-slate-400 font-bold uppercase">Tỷ lệ chuyên cần</div>
              </Card>

              <Card className="border-none shadow-sm bg-white p-6 space-y-2">
                <div className="flex justify-between items-start">
                   <div className="h-10 w-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                      <BookOpen className="h-5 w-5" />
                   </div>
                   <div className="text-emerald-500 font-bold text-xs">+5%</div>
                </div>
                <div className="text-3xl font-bold">78/100</div>
                <div className="text-xs text-slate-400 font-bold uppercase">Điểm trung bình</div>
              </Card>

              <Card className="border-none shadow-sm bg-white p-6 space-y-2">
                <div className="flex justify-between items-start">
                   <div className="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                      <TrendingUp className="h-5 w-5" />
                   </div>
                   <div className="text-emerald-500 font-bold text-xs">Phát triển</div>
                </div>
                <div className="text-3xl font-bold">620h</div>
                <div className="text-xs text-slate-400 font-bold uppercase">Tổng thời gian học</div>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="border-none shadow-sm bg-white p-6">
                <CardHeader className="px-0 pt-0">
                   <CardTitle className="text-lg font-headline">Tiến độ Học tập & Tương tác</CardTitle>
                   <CardDescription>Biểu đồ so sánh điểm số và mức độ tham gia qua các tuần.</CardDescription>
                </CardHeader>
                <div className="h-[300px] w-full mt-4">
                   <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                          cursor={{ fill: '#f8fafc' }}
                        />
                        <Bar dataKey="score" fill="#5850EC" radius={[4, 4, 0, 0]} name="Điểm trung bình" />
                        <Bar dataKey="engagement" fill="#8B5CF6" radius={[4, 4, 0, 0]} name="Tương tác (%)" />
                      </BarChart>
                   </ResponsiveContainer>
                </div>
              </Card>

              <Card className="border-none shadow-sm bg-white p-6">
                <CardHeader className="px-0 pt-0">
                   <CardTitle className="text-lg font-headline">Thành thạo theo Môn học</CardTitle>
                   <CardDescription>Phân bổ kiến thức học sinh đã đạt mức thành thạo.</CardDescription>
                </CardHeader>
                <div className="h-[300px] w-full mt-4 flex items-center justify-center">
                   <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={subjectMastery}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {subjectMastery.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                   </ResponsiveContainer>
                   <div className="space-y-2">
                      {subjectMastery.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                           <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                           <span className="text-xs font-medium text-slate-600">{item.name}</span>
                        </div>
                      ))}
                   </div>
                </div>
              </Card>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
