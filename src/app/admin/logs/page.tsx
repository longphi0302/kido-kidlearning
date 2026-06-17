
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Activity, Globe, Database, Brain, AlertCircle, CheckCircle2, Clock, Search } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export default function AdminLogsPage() {
  const logs = [
    { id: 1, time: "14:20:05", type: "Ingestion", event: "URL Crawl Completed", source: "https://vne.vn/math/p4", status: "success", detail: "8 pages crawled, 1.2MB raw data" },
    { id: 2, time: "14:21:12", type: "Extraction", event: "Knowledge Unit Created", source: "Gemini 2.5 Flash", status: "success", detail: "Extracted 12 concepts, 4 exercises from Segment #4" },
    { id: 3, time: "14:25:30", type: "System", event: "Database Backup", source: "Firestore", status: "success", detail: "Full export to GCS bucket: kiddio-backup-01" },
    { id: 4, time: "14:28:45", type: "Extraction", event: "Low Confidence Alert", source: "Gemini 2.5 Flash", status: "warning", detail: "Unit 'Trừ phân số' has 65% confidence. Flagged for review." },
    { id: 5, time: "14:30:00", type: "Ingestion", event: "YouTube Pipeline Start", source: "YT: bGZpYXk4ZzI", status: "processing", detail: "Speech-to-text conversion in progress..." },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success': return <Badge className="bg-emerald-50 text-emerald-600 border-none"><CheckCircle2 className="h-3 w-3 mr-1" /> Success</Badge>
      case 'warning': return <Badge className="bg-amber-50 text-amber-600 border-none"><AlertCircle className="h-3 w-3 mr-1" /> Warning</Badge>
      case 'error': return <Badge className="bg-rose-50 text-rose-600 border-none"><AlertCircle className="h-3 w-3 mr-1" /> Error</Badge>
      default: return <Badge className="bg-slate-50 text-slate-600 border-none"><Clock className="h-3 w-3 mr-1" /> Processing</Badge>
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Ingestion': return <Globe className="h-4 w-4 text-indigo-500" />
      case 'Extraction': return <Brain className="h-4 w-4 text-purple-500" />
      case 'System': return <Database className="h-4 w-4 text-slate-500" />
      default: return <Activity className="h-4 w-4 text-slate-400" />
    }
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="admin" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2 text-xl">Pipeline & System Logs</h1>
          </header>
          
          <main className="p-6 space-y-6 max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-headline font-bold text-slate-900">Nhật ký Hoạt động</h2>
                <p className="text-slate-500 font-medium">Tracking toàn bộ luồng dữ liệu từ Ingestion đến khi lưu vào Knowledge Base.</p>
              </div>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input placeholder="Tìm mã lỗi hoặc URL..." className="pl-10 rounded-full h-11 bg-white border-slate-100 shadow-sm" />
              </div>
            </div>

            <Card className="border-none shadow-sm overflow-hidden bg-white rounded-2xl">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead className="font-bold w-[120px]">Thời gian</TableHead>
                    <TableHead className="font-bold w-[150px]">Phân loại</TableHead>
                    <TableHead className="font-bold">Sự kiện</TableHead>
                    <TableHead className="font-bold">Nguồn/Công cụ</TableHead>
                    <TableHead className="font-bold w-[120px]">Trạng thái</TableHead>
                    <TableHead className="font-bold">Chi tiết</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logs.map((log) => (
                    <TableRow key={log.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell className="font-mono text-[11px] text-slate-500">{log.time}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 font-bold text-xs">
                          {getTypeIcon(log.type)}
                          {log.type}
                        </div>
                      </TableCell>
                      <TableCell className="font-bold text-slate-700 text-xs">{log.event}</TableCell>
                      <TableCell className="text-xs text-slate-500 truncate max-w-[150px]">{log.source}</TableCell>
                      <TableCell>{getStatusBadge(log.status)}</TableCell>
                      <TableCell className="text-[11px] text-slate-400 italic leading-relaxed">{log.detail}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <Card className="border-none shadow-sm bg-indigo-50 p-6 space-y-2 rounded-3xl">
                  <div className="flex justify-between items-center">
                     <p className="text-xs font-bold text-indigo-400 uppercase">Crawl Efficiency</p>
                     <Globe className="h-4 w-4 text-indigo-400" />
                  </div>
                  <p className="text-3xl font-headline font-bold text-indigo-900">92.4%</p>
                  <p className="text-[10px] text-indigo-500 font-medium">Tỷ lệ URL crawl thành công tuần này.</p>
               </Card>
               <Card className="border-none shadow-sm bg-purple-50 p-6 space-y-2 rounded-3xl">
                  <div className="flex justify-between items-center">
                     <p className="text-xs font-bold text-purple-400 uppercase">Extraction Rate</p>
                     <Brain className="h-4 w-4 text-purple-400" />
                  </div>
                  <p className="text-3xl font-headline font-bold text-purple-900">5.2 ku/pg</p>
                  <p className="text-[10px] text-purple-500 font-medium">Trung bình trích xuất được 5.2 KU trên mỗi trang crawl.</p>
               </Card>
               <Card className="border-none shadow-sm bg-rose-50 p-6 space-y-2 rounded-3xl">
                  <div className="flex justify-between items-center">
                     <p className="text-xs font-bold text-rose-400 uppercase">Model Latency</p>
                     <Clock className="h-4 w-4 text-rose-400" />
                  </div>
                  <p className="text-3xl font-headline font-bold text-rose-900">1.8s</p>
                  <p className="text-[10px] text-rose-500 font-medium">Thời gian trung bình AI xử lý 1 segment văn bản.</p>
               </Card>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
