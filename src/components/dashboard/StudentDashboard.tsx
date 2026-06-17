"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Flame, Trophy, Star, BookOpen, Brain, ArrowRight } from 'lucide-react'
import { StateWrapper } from '@/components/shared/StateWrapper'

export function StudentDashboard() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="p-6 lg:p-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-indigo-900">Hello, Minh Khai! 👋</h1>
          <p className="text-slate-500 mt-1">You are doing great! You have a 7-day streak.</p>
        </div>
        <div className="flex gap-3">
          <Badge variant="secondary" className="px-4 py-2 rounded-full flex items-center gap-2 bg-orange-50 text-orange-600 border-orange-100">
            <Flame className="h-4 w-4 fill-orange-600" />
            <span className="font-bold">7 Day Streak</span>
          </Badge>
          <Badge variant="secondary" className="px-4 py-2 rounded-full flex items-center gap-2 bg-indigo-50 text-indigo-600 border-indigo-100">
            <Star className="h-4 w-4 fill-indigo-600" />
            <span className="font-bold">Level 12</span>
          </Badge>
        </div>
      </div>

      <StateWrapper state={loading ? 'loading' : 'loaded'}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Learning Task */}
          <Card className="md:col-span-2 shadow-sm border-none bg-white overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="relative">
              <div className="flex items-center justify-between">
                <CardTitle className="font-headline">Continue Learning</CardTitle>
                <Badge variant="outline" className="text-indigo-600 border-indigo-200">Math Lớp 3</Badge>
              </div>
            </CardHeader>
            <CardContent className="relative space-y-4">
              <div className="flex items-start gap-4">
                <div className="h-16 w-16 rounded-2xl bg-indigo-100 flex items-center justify-center shrink-0">
                  <BookOpen className="h-8 w-8 text-indigo-600" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold font-headline text-slate-800">Introduction to Fractions</h3>
                  <p className="text-slate-500 text-sm">Unit 3: Parts of a whole. Estimated time: 15 mins</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-400">
                  <span>PROGRESS</span>
                  <span>65%</span>
                </div>
                <Progress value={65} className="h-2 bg-indigo-50" />
              </div>
              <Button className="w-full rounded-full py-6 text-lg font-bold shadow-indigo-100 shadow-xl mt-4">
                Resume Lesson <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>

          {/* Daily Goal */}
          <Card className="shadow-sm border-none bg-white">
            <CardHeader>
              <CardTitle className="font-headline text-lg">Daily Goal</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center py-6 text-center space-y-4">
              <div className="relative h-32 w-32 flex items-center justify-center">
                <svg className="h-full w-full rotate-[-90deg]">
                  <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
                  <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-indigo-600" strokeDasharray="364.4" strokeDashoffset={364.4 * (1 - 0.7)} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold font-headline">21</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">MINS LEFT</span>
                </div>
              </div>
              <p className="text-sm text-slate-500 font-medium">Goal: 30 mins/day</p>
            </CardContent>
          </Card>

          {/* Bento Grid Features */}
          <Card className="shadow-sm border-none bg-white hover:bg-slate-50 transition-colors cursor-pointer">
            <CardHeader className="pb-2">
              <div className="bg-purple-100 h-10 w-10 rounded-xl flex items-center justify-center">
                <Brain className="h-6 w-6 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-headline font-bold text-lg">Daily Review</h3>
              <p className="text-sm text-slate-500 mt-1">12 cards ready to review.</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-none bg-white hover:bg-slate-50 transition-colors cursor-pointer">
            <CardHeader className="pb-2">
              <div className="bg-amber-100 h-10 w-10 rounded-xl flex items-center justify-center">
                <Trophy className="h-6 w-6 text-amber-600" />
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-headline font-bold text-lg">Achievements</h3>
              <p className="text-sm text-slate-500 mt-1">3 new medals this week!</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-none bg-white hover:bg-slate-50 transition-colors cursor-pointer">
            <CardHeader className="pb-2">
              <div className="bg-emerald-100 h-10 w-10 rounded-xl flex items-center justify-center">
                <Star className="h-6 w-6 text-emerald-600" />
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-headline font-bold text-lg">Student Brain</h3>
              <p className="text-sm text-slate-500 mt-1">View your mastery map.</p>
            </CardContent>
          </Card>
        </div>
      </StateWrapper>
    </div>
  )
}
