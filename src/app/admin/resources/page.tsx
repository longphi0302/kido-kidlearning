
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Database } from 'lucide-react'

export default function AdminResourcesPage() {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="admin" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2 text-xl">Dữ liệu & Tài nguyên</h1>
          </header>
          <main className="p-6">
            <Card className="border-none shadow-sm">
               <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Database className="h-5 w-5" /> Firestore Overview</CardTitle></CardHeader>
               <CardContent><p className="text-slate-500">Giám sát dung lượng lưu trữ và số lượng bản ghi tri thức.</p></CardContent>
            </Card>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
