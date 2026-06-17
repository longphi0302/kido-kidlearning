import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Users, HeartHandshake, ShieldCheck } from 'lucide-react';

export default function Home() {
  const roles = [
    {
      id: 'student',
      title: 'Student (Học sinh)',
      description: 'Explore lessons, play games, and grow your brain.',
      icon: GraduationCap,
      href: '/dashboard',
      color: 'bg-indigo-500'
    },
    {
      id: 'teacher',
      title: 'Teacher (Giáo viên)',
      description: 'Manage classes and generate smart content.',
      icon: Users,
      href: '/teacher',
      color: 'bg-emerald-500'
    },
    {
      id: 'parent',
      title: 'Parent (Phụ huynh)',
      description: 'Track progress and support your child.',
      icon: HeartHandshake,
      href: '/parent',
      color: 'bg-purple-500'
    },
    {
      id: 'admin',
      title: 'Admin',
      description: 'System management and AI controls.',
      icon: ShieldCheck,
      href: '/admin',
      color: 'bg-slate-700'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFF] flex flex-col items-center justify-center p-6">
      <div className="max-w-4xl w-full space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-3 bg-white p-4 rounded-2xl shadow-xl shadow-indigo-100 border border-indigo-50 mb-4">
            <GraduationCap className="text-[#5850EC] h-10 w-10" />
            <span className="text-4xl font-headline font-bold tracking-tight text-indigo-900">
              Kiddio
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-headline font-bold text-slate-900">
            Welcome to the future of learning.
          </h1>
          <p className="text-slate-600 max-w-lg mx-auto">
            Choose your role to enter the Kiddio ecosystem and start your journey today.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {roles.map((role) => (
            <Card key={role.id} className="group hover:shadow-2xl transition-all duration-300 border-none shadow-indigo-100/50 shadow-lg">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className={`${role.color} p-3 rounded-xl text-white shadow-lg`}>
                  <role.icon className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="font-headline text-xl">{role.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-500 text-sm h-10">
                  {role.description}
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full rounded-full bg-indigo-600 hover:bg-indigo-700 font-semibold h-12">
                  <Link href={role.href}>Enter Portal</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center text-sm text-slate-400">
          <p>© 2024 Kiddio v2.0 • Intelligent Knowledge Extraction Platform</p>
        </div>
      </div>
    </div>
  );
}
