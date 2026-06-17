
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  ShieldCheck, 
  Users, 
  Cpu, 
  Database, 
  Activity, 
  Settings,
  Server,
  Zap
} from 'lucide-react'
import { Progress } from '@/components/ui/progress'

export default function AdminPage() {
  const stats = [
    { label: "Người dùng hệ thống", value: "1,248", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Yêu cầu AI / phút", value: "85", icon: Cpu, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Tổng tri thức (KU)", value: "12,450", icon: Database, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Sức khỏe Server", value: "99.9%", icon: Server, color: "text-amber-600", bg: "bg-amber-50" },
  ]

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="admin" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2 text-xl">Hệ thống Quản trị (Admin)</h1>
          </header>
          
          <main className="p-6 space-y-8 max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-headline font-bold text-slate-900">Tổng quan Hệ thống</h2>
                <p className="text-slate-500">Giám sát tài nguyên AI và dữ liệu toàn cầu của Kiddio.</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="rounded-full">
                  <Activity className="h-4 w-4 mr-2" /> Nhật ký Log
                </Button>
                <Button className="rounded-full bg-slate-900 text-white shadow-lg">
                  <Settings className="h-4 w-4 mr-2" /> Cấu hình AI
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <Card key={i} className="border-none shadow-sm bg-white p-4 flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-2xl ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-xs text-slate-400 font-bold uppercase">{stat.label}</div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="border-none shadow-sm bg-white p-6">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Cpu className="h-5 w-5 text-indigo-600" /> Trạng thái AI Model
                  </CardTitle>
                </CardHeader>
                <div className="space-y-6 mt-4">
                  {[
                    { name: "Gemini 1.5 Pro (Pipeline T2/T3)", status: "Active", load: 45 },
                    { name: "Gemini 1.5 Flash (Generators T5)", status: "Active", load: 78 },
                    { name: "Speech-to-Text (YouTube T1)", status: "Idle", load: 12 },
                    { name: "OCR Engine (Image T1)", status: "Maintenance", load: 0 },
                  ].map((model, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-bold text-slate-700">{model.name}</span>
                        <Badge className={model.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-none' : 'bg-rose-50 text-rose-600 border-none'}>
                          {model.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3">
                        <Progress value={model.load} className="h-1.5 flex-1" />
                        <span className="text-xs text-slate-400 font-bold">{model.load}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="border-none shadow-sm bg-white p-6">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Database className="h-5 w-5 text-emerald-600" /> Phân bổ tri thức theo môn
                  </CardTitle>
                </CardHeader>
                <div className="space-y-4 mt-4">
                  {[
                    { subject: "Toán học", count: "4,500", color: "bg-blue-500" },
                    { subject: "Tiếng Việt", count: "3,200", color: "bg-rose-500" },
                    { subject: "Tiếng Anh", count: "2,850", color: "bg-indigo-500" },
                    { subject: "Khoa học", count: "1,900", color: "bg-amber-500" },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                      <div className="flex items-center gap-3">
                        <div className={`h-3 w-3 rounded-full ${s.color}`} />
                        <span className="font-bold text-slate-700">{s.subject}</span>
                      </div>
                      <span className="text-sm font-bold text-slate-500">{s.count} units</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <Card className="border-none shadow-sm bg-indigo-900 text-white p-8 rounded-[32px] overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <ShieldCheck className="h-48 w-48" />
              </div>
              <div className="relative z-10 space-y-4 max-w-2xl">
                <h3 className="text-2xl font-headline font-bold">Hành động Bảo mật & Hệ thống</h3>
                <p className="text-indigo-100">Dọn dẹp Raw Content cũ, kiểm tra tính toàn vẹn của Knowledge Graph hoặc phân quyền người dùng cấp cao.</p>
                <div className="flex gap-3 pt-2">
                  <Button className="bg-white text-indigo-900 hover:bg-indigo-50 rounded-full font-bold">Quản lý User</Button>
                  <Button variant="ghost" className="text-white border border-white/20 rounded-full font-bold">Backup Database</Button>
                </div>
              </div>
            </Card>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
