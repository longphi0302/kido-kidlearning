
"use client"

import React, { useState } from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Brain, RotateCcw, ThumbsUp, ThumbsDown, Sparkles } from 'lucide-react'

export default function FlashcardsPage() {
  const [isFlipped, setIsFlipped] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const cards = [
    { front: "7 x 8 bằng bao nhiêu?", back: "56", hint: "Gợi ý: Nhiều hơn 7x7 là 49" },
    { front: "Thủ đô của Việt Nam là gì?", back: "Hà Nội", hint: "Gợi ý: Thành phố ngàn năm văn hiến" },
    { front: "Nước sôi ở bao nhiêu độ C?", back: "100°C", hint: "Gợi ý: Một con số tròn trịa" }
  ]

  const nextCard = () => {
    setIsFlipped(false)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length)
    }, 200)
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F9FAFF]">
        <AppSidebar role="student" />
        <SidebarInset className="flex flex-col flex-1 overflow-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-indigo-50/50 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <h1 className="font-headline font-bold text-indigo-900 ml-2">Luyện trí nhớ (Flashcards)</h1>
          </header>
          <main className="p-6 flex flex-col items-center justify-center min-h-[calc(100vh-64px)]">
            <div className="w-full max-w-xl space-y-8">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Brain className="h-3 w-3" /> Spaced Repetition
                </div>
                <h2 className="text-3xl font-headline font-bold text-slate-900">Hôm nay bạn cần ôn tập {cards.length} thẻ</h2>
              </div>

              <div 
                className="relative h-80 w-full cursor-pointer perspective-1000"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <div className={`relative w-full h-full transition-all duration-500 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                  {/* Front Side */}
                  <Card className="absolute inset-0 backface-hidden border-none shadow-2xl bg-white flex flex-col items-center justify-center p-10 text-center rounded-3xl">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-4">Câu hỏi</p>
                    <h3 className="text-2xl font-headline font-bold text-slate-800">{cards[currentIndex].front}</h3>
                    <div className="mt-8 flex items-center gap-2 text-indigo-500 text-sm font-medium animate-pulse">
                      <Sparkles className="h-4 w-4" /> Click để xem đáp án
                    </div>
                  </Card>

                  {/* Back Side */}
                  <Card className="absolute inset-0 backface-hidden border-none shadow-2xl bg-indigo-600 text-white flex flex-col items-center justify-center p-10 text-center rounded-3xl rotate-y-180">
                    <p className="text-indigo-200 text-xs font-bold uppercase mb-4">Đáp án</p>
                    <h3 className="text-4xl font-headline font-bold">{cards[currentIndex].back}</h3>
                    <p className="mt-6 text-indigo-100 text-sm italic">{cards[currentIndex].hint}</p>
                  </Card>
                </div>
              </div>

              <div className="flex justify-center gap-4">
                <Button variant="outline" className="rounded-full h-14 w-14 border-red-200 text-red-500 hover:bg-red-50" onClick={(e) => {e.stopPropagation(); nextCard()}}>
                  <ThumbsDown className="h-6 w-6" />
                </Button>
                <Button className="rounded-full px-8 h-14 bg-indigo-600 shadow-xl shadow-indigo-100 font-bold" onClick={() => setIsFlipped(!isFlipped)}>
                  <RotateCcw className="mr-2 h-5 w-5" /> Lật thẻ
                </Button>
                <Button variant="outline" className="rounded-full h-14 w-14 border-emerald-200 text-emerald-500 hover:bg-emerald-50" onClick={(e) => {e.stopPropagation(); nextCard()}}>
                  <ThumbsUp className="h-6 w-6" />
                </Button>
              </div>

              <div className="flex justify-center gap-1">
                {cards.map((_, i) => (
                  <div key={i} className={`h-1.5 rounded-full transition-all ${i === currentIndex ? 'w-8 bg-indigo-600' : 'w-2 bg-slate-200'}`} />
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
      <style jsx global>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </SidebarProvider>
  )
}
