
"use client"

import * as React from "react"
import {
  BookOpen,
  Brain,
  GraduationCap,
  LayoutDashboard,
  Library,
  MessageSquare,
  Settings,
  Users,
  Trophy,
  History,
  FilePlus2,
  PieChart,
  Database,
  Network,
  Settings2,
  ShieldCheck,
  HeartHandshake,
  Cpu,
  TrendingUp,
  Activity,
  MessageCircle,
  Globe
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent
} from "@/components/ui/sidebar"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function AppSidebar({ role = "student" }: { role?: "student" | "teacher" | "parent" | "admin" }) {
  const pathname = usePathname()

  const studentItems = [
    { title: "Bàn làm việc", icon: LayoutDashboard, url: "/dashboard" },
    { title: "Bài học của tôi", icon: BookOpen, url: "/lessons" },
    { title: "Thẻ ghi nhớ", icon: Brain, url: "/flashcards" },
    { title: "Gia sư AI", icon: MessageSquare, url: "/tutor" },
    { title: "Thành tích", icon: Trophy, url: "/achievements" },
    { title: "Nhật ký học tập", icon: History, url: "/history" },
  ]

  const teacherItems = [
    { title: "Tổng quan", icon: LayoutDashboard, url: "/teacher" },
    { title: "Nhập liệu & Crawl (T1)", icon: Globe, url: "/teacher/ingestion" },
    { title: "Quản lý Tài liệu", icon: Library, url: "/teacher/content" },
    { title: "Kho tri thức (T2)", icon: Database, url: "/teacher/knowledge-base" },
    { title: "Bản đồ kỹ năng (T3)", icon: Network, url: "/teacher/skill-graph" },
    { title: "Lớp học", icon: Users, url: "/teacher/classes" },
    { title: "Báo cáo & Phân tích", icon: PieChart, url: "/teacher/analytics" },
    { title: "Soạn giáo án AI", icon: FilePlus2, url: "/teacher/lesson-planner" },
  ]

  const parentItems = [
    { title: "Dashboard Phụ huynh", icon: HeartHandshake, url: "/parent" },
    { title: "Tiến độ của con", icon: TrendingUp, url: "/parent/progress" },
    { title: "Báo cáo học tập", icon: PieChart, url: "/parent/reports" },
    { title: "Liên hệ giáo viên", icon: MessageCircle, url: "/parent/contact" },
  ]

  const adminItems = [
    { title: "Hệ thống Quản trị", icon: ShieldCheck, url: "/admin" },
    { title: "Giám sát AI", icon: Cpu, url: "/admin/ai-monitor" },
    { title: "Quản lý Người dùng", icon: Users, url: "/admin/users" },
    { title: "Dữ liệu & Tài nguyên", icon: Database, url: "/admin/resources" },
    { title: "Cấu hình Log", icon: Activity, url: "/admin/logs" },
    { title: "Cài đặt chung", icon: Settings, url: "/admin/settings" },
  ]

  const menuMap = {
    student: studentItems,
    teacher: teacherItems,
    parent: parentItems,
    admin: adminItems
  }

  const menuItems = menuMap[role] || studentItems
  const roleLabels = {
    student: "Học sinh",
    teacher: "Giáo viên",
    parent: "Phụ huynh",
    admin: "Quản trị viên"
  }

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary h-10 w-10 rounded-xl flex items-center justify-center shadow-indigo-200 shadow-lg">
            <GraduationCap className="text-white h-6 w-6" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-indigo-900 group-data-[collapsible=icon]:hidden">
            Kiddio
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-4">Menu Chính ({roleLabels[role]})</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url} tooltip={item.title}>
                    <Link href={item.url}>
                      <item.icon className={pathname === item.url ? "text-indigo-600" : ""} />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel className="px-4">Hỗ trợ</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/settings"}>
                  <Link href="/settings">
                    <Settings2 />
                    <span>Cấu hình & Cài đặt</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-indigo-50">
        <div className="flex items-center gap-3 group-data-[collapsible=icon]:hidden">
          <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center">
            <span className="text-indigo-700 text-xs font-bold">{role[0].toUpperCase()}</span>
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold truncate max-w-[120px]">
              {role === "teacher" ? "Thầy Nguyễn" : role === "admin" ? "Admin Kiddio" : role === "parent" ? "Phụ huynh Minh Khai" : "Minh Khai"}
            </span>
            <span className="text-xs text-muted-foreground capitalize">{roleLabels[role]}</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
