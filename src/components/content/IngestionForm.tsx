"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Link2, FileText, Youtube, Image as ImageIcon, Upload, Loader2, CheckCircle2 } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export function IngestionForm() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate processing
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      toast({
        title: "Content Uploaded",
        description: "AI is currently extracting knowledge units from your document.",
      })
    }, 2000)
  }

  if (success) {
    return (
      <Card className="border-none shadow-xl bg-white max-w-2xl mx-auto text-center p-12 space-y-6">
        <div className="flex justify-center">
          <div className="h-20 w-20 rounded-full bg-emerald-50 flex items-center justify-center">
            <CheckCircle2 className="h-12 w-12 text-emerald-500" />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-headline font-bold">Processing Successful</h2>
          <p className="text-slate-500">Your content has been added to the processing queue. We'll notify you when the knowledge units are ready for review.</p>
        </div>
        <Button onClick={() => setSuccess(false)} variant="outline" className="rounded-full px-8">Upload More</Button>
      </Card>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold text-indigo-900">Add New Learning Material</h1>
        <p className="text-slate-500">Import PDFs, URLs, or videos to expand Kiddio's intelligent knowledge graph.</p>
      </div>

      <Tabs defaultValue="url" className="w-full">
        <TabsList className="grid w-full grid-cols-4 h-14 p-1 bg-indigo-50/50 rounded-2xl mb-8">
          <TabsTrigger value="url" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm">
            <Link2 className="h-4 w-4 mr-2" /> URL
          </TabsTrigger>
          <TabsTrigger value="pdf" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm">
            <FileText className="h-4 w-4 mr-2" /> PDF
          </TabsTrigger>
          <TabsTrigger value="youtube" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm">
            <Youtube className="h-4 w-4 mr-2" /> Video
          </TabsTrigger>
          <TabsTrigger value="image" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm">
            <ImageIcon className="h-4 w-4 mr-2" /> Image
          </TabsTrigger>
        </TabsList>

        <form onSubmit={handleSubmit}>
          <TabsContent value="url">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="font-headline">Import from Website</CardTitle>
                <CardDescription>Paste URLs to educational articles or documentation.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="url">Website URL</Label>
                  <Input id="url" placeholder="https://example.com/educational-content" className="rounded-xl" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="e.g. Mathematics" className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="grade">Grade Level</Label>
                    <Input id="grade" placeholder="e.g. Lớp 4" className="rounded-xl" />
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full rounded-full h-12 bg-indigo-600 font-bold" disabled={loading}>
                  {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Crawling Site...</> : "Start Extraction"}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="pdf">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="font-headline">Upload PDF Document</CardTitle>
                <CardDescription>Upload textbooks, worksheets, or curriculum guides (Max 50MB).</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-indigo-100 rounded-2xl p-12 text-center space-y-4 hover:bg-indigo-50/30 transition-colors cursor-pointer group">
                  <div className="mx-auto h-16 w-16 rounded-full bg-indigo-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Upload className="h-8 w-8 text-indigo-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-slate-700">Click or drag and drop to upload</p>
                    <p className="text-sm text-slate-400">Supports PDF, DOCX up to 50MB</p>
                  </div>
                  <Input type="file" className="hidden" id="file-upload" />
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full rounded-full h-12 bg-indigo-600 font-bold" disabled={loading}>
                  {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Parsing PDF...</> : "Upload & Analyze"}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* Other tabs follow same pattern */}
        </form>
      </Tabs>
    </div>
  )
}
