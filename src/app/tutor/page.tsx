import { ChatInterface } from "@/components/tutor/ChatInterface"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"

export default function TutorPage() {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="student" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-indigo-50/50 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <div className="flex-1 text-center">
              <h1 className="font-headline font-bold text-slate-900">AI Tutor Helper</h1>
            </div>
          </header>
          <main className="flex-1 p-6">
            <ChatInterface />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
