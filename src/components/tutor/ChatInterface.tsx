"use client"

import React, { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Send, GraduationCap, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react'
import { chatWithAITutor } from '@/ai/flows/chat-with-ai-tutor-flow'

type Message = {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi! I'm Kiddio, your learning buddy. How can I help you today? You can ask me about math, stories, or anything you're studying!",
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isTyping) return

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    try {
      const result = await chatWithAITutor({
        message: input
      })

      const assistantMessage: Message = {
        role: 'assistant',
        content: result.response,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error(error)
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <Card className="flex flex-col h-[calc(100vh-140px)] border-none shadow-xl bg-white overflow-hidden max-w-4xl mx-auto rounded-2xl">
      <CardHeader className="bg-indigo-600 text-white p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center border border-white/30 backdrop-blur-md">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <div>
            <CardTitle className="text-lg font-headline">Kiddio AI Tutor</CardTitle>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-indigo-100 font-medium">Ready to help</span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-hidden p-0 bg-slate-50/30">
        <ScrollArea className="h-full p-6">
          <div className="space-y-6">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <Avatar className="h-8 w-8 mt-1 border border-slate-100">
                    <AvatarFallback className={msg.role === 'user' ? 'bg-indigo-100 text-indigo-700' : 'bg-purple-100 text-purple-700'}>
                      {msg.role === 'user' ? 'MK' : 'K'}
                    </AvatarFallback>
                    {msg.role === 'assistant' && (
                      <AvatarImage src="https://picsum.photos/seed/kiddio_avatar/100/100" />
                    )}
                  </Avatar>
                  <div className={`rounded-2xl p-4 shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-indigo-600 text-white rounded-tr-none'
                      : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                  }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    <span className={`text-[10px] mt-2 block ${msg.role === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex gap-3">
                  <Avatar className="h-8 w-8 mt-1">
                    <AvatarFallback className="bg-purple-100 text-purple-700">K</AvatarFallback>
                  </Avatar>
                  <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none p-4 flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-indigo-500" />
                    <span className="text-xs text-slate-400 font-medium">Kiddio is thinking...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>
      </CardContent>

      <CardFooter className="p-4 bg-white border-t">
        <form onSubmit={handleSend} className="flex w-full items-center gap-3">
          <Button type="button" variant="ghost" size="icon" className="rounded-full h-10 w-10 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50">
            <ImageIcon className="h-6 w-6" />
          </Button>
          <div className="relative flex-1">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="rounded-full pr-12 h-12 border-slate-200 focus:ring-indigo-500 bg-slate-50"
            />
            <div className="absolute right-3 top-3 text-slate-300 pointer-events-none">
              <Sparkles className="h-6 w-6" />
            </div>
          </div>
          <Button type="submit" size="icon" className="rounded-full h-12 w-12 bg-indigo-600 shadow-indigo-200 shadow-lg" disabled={!input.trim() || isTyping}>
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  )
}
