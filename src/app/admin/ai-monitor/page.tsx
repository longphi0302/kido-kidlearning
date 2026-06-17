
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Cpu, Zap, Activity, Clock } from 'lucide-react'

export default function AIMonitorPage() {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="admin" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2 text-xl">Giám sát AI (Monitor)</h1>
          </header>
          <main className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <Card className="border-none shadow-sm">
                  <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Cpu className="h-5 w-5" /> Token Usage</CardTitle></CardHeader>
                  <CardContent><p className="text-slate-500">Thống kê lưu lượng sử dụng Gemini API thực tế.</p></CardContent>
               </Card>
               <Card className="border-none shadow-sm">
                  <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Clock className="h-5 w-5" /> Latency</CardTitle></CardHeader>
                  <CardContent><p className="text-slate-500">Thời gian phản hồi trung bình của Pipeline: 1.2s</p></CardContent>
               </Card>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
