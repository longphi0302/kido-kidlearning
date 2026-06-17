
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { FileText, Search, CheckCircle2, Clock } from 'lucide-react'
import { Input } from '@/components/ui/input'
import Link from 'next/link'

export default function ContentHubPage() {
  const contents = [
    {
      id: '1',
      name: 'Toán 4 - Phân số cơ bản',
      type: 'PDF',
      status1: 'completed',
      status2: 'completed',
      units: 12,
      date: '15/03/2024'
    },
    {
      id: '2',
      name: 'Video: Hệ mặt trời',
      type: 'YouTube',
      status1: 'completed',
      status2: 'processing',
      units: 0,
      date: '14/03/2024'
    }
  ]

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="teacher" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2">Kho Tri Thức</h1>
          </header>
          
          <main className="p-6 space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-headline font-bold text-slate-900">Quản lý Pipeline</h2>
                <p className="text-slate-500">Dữ liệu thô đang được AI xử lý trích xuất.</p>
              </div>
              <Button asChild className="rounded-full bg-indigo-600">
                <Link href="/teacher/ingestion">+ Nhập nội dung mới</Link>
              </Button>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input placeholder="Tìm kiếm tài liệu..." className="pl-10 rounded-xl" />
            </div>

            <div className="grid grid-cols-1 gap-4">
              {contents.map((item) => (
                <Card key={item.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-indigo-50 flex items-center justify-center">
                        <FileText className="h-6 w-6 text-indigo-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{item.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className="text-[10px]">{item.type}</Badge>
                          <span className="text-[10px] text-slate-400">{item.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-8">
                      <div className="text-center">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Tầng 1</p>
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto mt-1" />
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Tầng 2</p>
                        {item.status2 === 'processing' ? (
                          <Clock className="h-4 w-4 text-amber-500 mx-auto mt-1 animate-pulse" />
                        ) : (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto mt-1" />
                        )}
                      </div>
                      <div className="text-right border-l pl-8 border-slate-100">
                        <div className="text-xl font-bold text-indigo-600">{item.units}</div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Đơn vị KT</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
