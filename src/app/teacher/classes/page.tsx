
"use client"

import React from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, UserPlus, MoreVertical, GraduationCap, Calendar, Mail } from 'lucide-react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export default function ClassesPage() {
  const students = [
    { id: '1', name: 'Minh Khai', email: 'minhkhai@kiddio.edu.vn', grade: '3', streak: 7, level: 12, status: 'Online' },
    { id: '2', name: 'Anh Thư', email: 'anhthu@kiddio.edu.vn', grade: '3', streak: 4, level: 10, status: 'Offline' },
    { id: '3', name: 'Gia Bảo', email: 'giabao@kiddio.edu.vn', grade: '3', streak: 12, level: 15, status: 'Online' },
    { id: '4', name: 'Ngọc Hân', email: 'ngochan@kiddio.edu.vn', grade: '3', streak: 0, level: 8, status: 'Offline' },
  ]

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="teacher" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2 text-xl">Quản lý Lớp học</h1>
          </header>
          
          <main className="p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-headline font-bold text-slate-900">Danh sách Học sinh</h2>
                <p className="text-slate-500">Quản lý và theo dõi tiến độ của các em học sinh lớp 3A.</p>
              </div>
              <Button className="rounded-full bg-indigo-600 shadow-lg shadow-indigo-100">
                <UserPlus className="h-4 w-4 mr-2" /> Thêm học sinh
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
               {[
                 { label: "Tổng số", value: "32", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
                 { label: "Đang học", value: "18", icon: GraduationCap, color: "text-emerald-600", bg: "bg-emerald-50" },
                 { label: "Vắng mặt", value: "2", icon: Calendar, color: "text-rose-600", bg: "bg-rose-50" },
                 { label: "Mới tham gia", value: "5", icon: UserPlus, color: "text-amber-600", bg: "bg-amber-50" },
               ].map((stat, i) => (
                 <Card key={i} className="border-none shadow-sm bg-white p-4 flex items-center gap-4">
                   <div className={`h-10 w-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                     <stat.icon className={`h-5 w-5 ${stat.color}`} />
                   </div>
                   <div>
                     <div className="text-2xl font-bold">{stat.value}</div>
                     <div className="text-xs text-slate-400 font-bold uppercase">{stat.label}</div>
                   </div>
                 </Card>
               ))}
            </div>

            <Card className="border-none shadow-sm overflow-hidden bg-white rounded-2xl">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead className="font-bold">Học sinh</TableHead>
                    <TableHead className="font-bold">Khối lớp</TableHead>
                    <TableHead className="font-bold">Cấp độ (XP)</TableHead>
                    <TableHead className="font-bold">Chuỗi học</TableHead>
                    <TableHead className="font-bold">Trạng thái</TableHead>
                    <TableHead className="text-right font-bold">Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student) => (
                    <TableRow key={student.id} className="hover:bg-slate-50/50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10 border border-slate-100 shadow-sm">
                            <AvatarImage src={`https://picsum.photos/seed/${student.id}/100/100`} />
                            <AvatarFallback>{student.name[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-bold text-slate-900">{student.name}</div>
                            <div className="text-xs text-slate-400 flex items-center gap-1"><Mail className="h-3 w-3" /> {student.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-indigo-50 text-indigo-600 border-none font-bold">Lớp {student.grade}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="font-bold text-slate-700">Level {student.level}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-orange-600 font-bold">
                           <Zap className="h-4 w-4 fill-orange-600" /> {student.streak} ngày
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                           <div className={`h-2 w-2 rounded-full ${student.status === 'Online' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                           <span className="text-xs font-medium text-slate-500">{student.status}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="rounded-full">
                          <MoreVertical className="h-4 w-4 text-slate-400" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
