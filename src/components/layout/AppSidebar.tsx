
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
  Network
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
    { title: "Dashboard", icon: LayoutDashboard, url: "/dashboard" },
    { title: "My Lessons", icon: BookOpen, url: "/lessons" },
    { title: "Flashcards", icon: Brain, url: "/flashcards" },
    { title: "AI Tutor", icon: MessageSquare, url: "/tutor" },
    { title: "Achievements", icon: Trophy, url: "/achievements" },
    { title: "History", icon: History, url: "/history" },
  ]

  const teacherItems = [
    { title: "Overview", icon: LayoutDashboard, url: "/teacher" },
    { title: "My Classes", icon: Users, url: "/teacher/classes" },
    { title: "Content Hub", icon: Library, url: "/teacher/content" },
    { title: "Knowledge Base", icon: Database, url: "/teacher/knowledge-base" },
    { title: "Skill Graph", icon: Network, url: "/teacher/skill-graph" },
    { title: "New Material", icon: FilePlus2, url: "/teacher/ingestion" },
    { title: "Analytics", icon: PieChart, url: "/teacher/analytics" },
  ]

  const menuItems = role === "teacher" ? teacherItems : studentItems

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
          <SidebarGroupLabel className="px-4">Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url} tooltip={item.title}>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel className="px-4">Account</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/settings"}>
                  <Link href="/settings">
                    <Settings />
                    <span>Settings</span>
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
          <div className="flex flex-col">
            <span className="text-sm font-semibold truncate max-w-[120px]">
              {role === "teacher" ? "Prof. Nguyen" : "Minh Khai"}
            </span>
            <span className="text-xs text-muted-foreground capitalize">{role}</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
