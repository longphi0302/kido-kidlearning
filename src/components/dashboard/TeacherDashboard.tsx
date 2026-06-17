"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, Library, FilePlus2, PieChart, Plus, ArrowUpRight, MessageSquareCode } from 'lucide-react'
import { StateWrapper } from '@/components/shared/StateWrapper'
import Link from 'next/link'

export function TeacherDashboard() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const classes = [
    { id: '3a', name: 'Lớp 3A - Toán', students: 32, active: 28, lastActivity: '2 hours ago' },
    { id: '3b', name: 'Lớp 3B - Toán', students: 30, active: 25, lastActivity: '5 mins ago' },
  ]

  return (
    <div className="p-6 lg:p-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-indigo-900">Teacher Central</h1>
          <p className="text-slate-500 mt-1">Monitor class performance and manage your educational content.</p>
        </div>
        <Button className="rounded-full px-6 bg-indigo-600 hover:bg-indigo-700 h-12">
          <Plus className="mr-2 h-5 w-5" /> Create New Class
        </Button>
      </div>

      <StateWrapper state={loading ? 'loading' : 'loaded'}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-none shadow-sm shadow-indigo-100">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs font-bold uppercase tracking-wider">Total Students</CardDescription>
              <CardTitle className="text-3xl font-headline">62</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-emerald-600 text-sm font-medium">
                <ArrowUpRight className="h-4 w-4 mr-1" /> 12% from last month
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm shadow-indigo-100">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs font-bold uppercase tracking-wider">Active Today</CardDescription>
              <CardTitle className="text-3xl font-headline">53</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-slate-500 text-sm font-medium">
                85% of total students
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm shadow-indigo-100">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs font-bold uppercase tracking-wider">Content Units</CardDescription>
              <CardTitle className="text-3xl font-headline">142</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-indigo-600 text-sm font-medium">
                24 new AI units generated
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm shadow-indigo-100">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs font-bold uppercase tracking-wider">Avg. Score</CardDescription>
              <CardTitle className="text-3xl font-headline">7.8</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-slate-500 text-sm font-medium">
                Across all math classes
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-headline font-bold text-slate-800 px-1">My Classes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {classes.map((cls) => (
                <Card key={cls.id} className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="font-headline text-lg">{cls.name}</CardTitle>
                      <Badge variant="secondary" className="bg-indigo-50 text-indigo-600 border-none">{cls.id.toUpperCase()}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">Students</span>
                      <span className="font-bold">{cls.students}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">Active Now</span>
                      <span className="font-bold text-emerald-600">{cls.active}</span>
                    </div>
                    <Button variant="outline" className="w-full rounded-full group">
                      View Class Details <ArrowUpRight className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-headline font-bold text-slate-800 px-1">AI Copilot</h2>
            <div className="space-y-4">
              <Card className="border-none shadow-sm bg-indigo-600 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <MessageSquareCode className="h-16 w-16" />
                </div>
                <CardHeader>
                  <CardTitle className="font-headline text-lg">Smart Lesson Plan</CardTitle>
                  <CardDescription className="text-indigo-100">Generate a detailed plan for your next session.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full bg-white text-indigo-600 hover:bg-indigo-50 rounded-full font-bold">
                    <Link href="/teacher/lesson-planner">Start AI Planner</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm bg-white">
                <CardHeader className="pb-2">
                  <CardTitle className="font-headline text-lg flex items-center gap-2">
                    <Library className="h-5 w-5 text-purple-600" /> Content Ingestion
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-slate-500">Add new PDFs, URLs or YouTube videos to Kiddio's brain.</p>
                  <Button asChild variant="ghost" className="w-full text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 justify-between px-2">
                    <Link href="/teacher/content">Open Content Hub <ArrowRight className="h-4 w-4" /></Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </StateWrapper>
    </div>
  )
}
