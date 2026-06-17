
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Users, HeartHandshake, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Home() {
  const roles = [
    {
      id: 'student',
      title: 'Student (Học sinh)',
      description: 'Khám phá bài học cá nhân hóa, chơi game và phát triển trí tuệ.',
      icon: GraduationCap,
      href: '/dashboard',
      color: 'bg-indigo-500',
      tag: 'Kiddio App'
    },
    {
      id: 'teacher',
      title: 'Teacher (Giáo viên)',
      description: 'Quản lý lớp học, chuẩn hóa tri thức và soạn giáo án AI.',
      icon: Users,
      href: '/teacher',
      color: 'bg-emerald-500',
      tag: 'Copilot'
    },
    {
      id: 'parent',
      title: 'Parent (Phụ huynh)',
      description: 'Theo dõi tiến trình, hiểu DNA học tập và đồng hành cùng con.',
      icon: HeartHandshake,
      href: '/parent',
      color: 'bg-purple-500',
      tag: 'Insights'
    },
    {
      id: 'admin',
      title: 'Admin (Quản trị)',
      description: 'Giám sát hệ thống, tài nguyên AI và bảo mật dữ liệu.',
      icon: ShieldCheck,
      href: '/admin',
      color: 'bg-slate-800',
      tag: 'System'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFF] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl w-full space-y-16 relative z-10">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-3 bg-white p-4 rounded-[24px] shadow-2xl shadow-indigo-100 border border-indigo-50 mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="bg-indigo-600 p-2 rounded-xl">
               <GraduationCap className="text-white h-8 w-8" />
            </div>
            <span className="text-4xl font-headline font-bold tracking-tight text-indigo-900">
              Kiddio v2.0
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-slate-900 leading-tight">
              Tương lai giáo dục thông minh.
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Nền tảng cá nhân hóa học tập dựa trên Pipeline AI 5 tầng: <br className="hidden md:block" />
              Từ dữ liệu thô đến trí tuệ số.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role, i) => (
            <Card key={role.id} className="group hover:shadow-2xl transition-all duration-500 border-none shadow-indigo-100/50 shadow-lg hover:translate-y-[-8px] bg-white overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-8" style={{ animationDelay: `${i * 100}ms` }}>
              <div className={`h-1.5 w-full ${role.color}`} />
              <CardHeader className="flex flex-col items-start gap-4 pb-4">
                <div className={`${role.color} p-3 rounded-2xl text-white shadow-lg group-hover:rotate-12 transition-transform duration-500`}>
                  <role.icon className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="font-headline text-xl">{role.title}</CardTitle>
                  </div>
                  <Badge variant="secondary" className="bg-slate-100 text-slate-500 text-[9px] uppercase font-bold tracking-widest">{role.tag}</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-slate-500 text-sm leading-relaxed">
                  {role.description}
                </CardDescription>
              </CardContent>
              <CardFooter className="pt-0">
                <Button asChild className={`w-full rounded-full ${role.color} hover:brightness-110 font-bold h-12 group/btn`}>
                  <Link href={role.href} className="flex items-center justify-center gap-2">
                    Truy cập Portal <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center space-y-4">
          <div className="text-sm text-slate-400 font-medium">
            <p>© 2024 Kiddio v2.0 • Intelligent Knowledge Extraction Platform</p>
          </div>
          <div className="flex justify-center gap-8 opacity-50 grayscale hover:opacity-100 transition-all duration-500">
             <div className="flex items-center gap-2 font-bold text-slate-400 italic">Genkit</div>
             <div className="flex items-center gap-2 font-bold text-slate-400 italic">Firebase</div>
             <div className="flex items-center gap-2 font-bold text-slate-400 italic">Next.js 15</div>
          </div>
        </div>
      </div>
    </div>
  );
}
