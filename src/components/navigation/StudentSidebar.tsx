'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BookMarked,
  BookOpen,
  FileText,
  PenTool,
  AlertCircle,
  Bookmark,
  BarChart3,
  User,
  GraduationCap,
  Clock,
  ChevronRight,
  LogOut,
  Award,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { createClient } from '@/lib/supabase/client';

interface StudentSidebarProps {
  className?: string;
}

export function StudentSidebar({ className }: StudentSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      const supabase = createClient();
      await supabase.auth.signOut();
    } finally {
      router.push('/login');
      router.refresh();
    }
  };

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Paper 1 Adaptive', href: '/onboarding/paper-1', icon: GraduationCap, isNet: true },
    { label: 'BPSC TRE 4.0 Hub', href: '/bpsc-tre', icon: Award, isBpsc: true },
    { label: 'Syllabus Explorer', href: '/exams/ugc-net', icon: BookMarked },
    { label: 'Short Notes (CuriousBytes)', href: '/notes', icon: BookOpen },
    { label: 'PYQ Explorer', href: '/pyq-explorer?exam=ugc-net', icon: FileText },
    { label: 'Practice & Quizzes', href: '/practice?exam=ugc-net', icon: PenTool },
    { label: 'Mistake Notebook', href: '/mistakes', icon: AlertCircle },
    { label: 'Bookmarks', href: '/bookmarks', icon: Bookmark },
    { label: 'Analytics', href: '/analytics', icon: BarChart3 },
    { label: 'Cohort Mentor', href: '/mentor/cohorts', icon: Award },
    { label: 'Pro & Cohort Plans', href: '/pricing', icon: Clock },
    { label: 'Profile & Settings', href: '/profile', icon: User },
  ];

  return (
    <aside
      className={cn(
        'w-64 flex-shrink-0 border-r border-slate-200 bg-white min-h-[calc(100vh-4rem)] flex flex-col justify-between p-4',
        className
      )}
    >
      <div className="space-y-6">
        {/* Active Exam Selector / Dual Track */}
        <div className="rounded-xl bg-gradient-to-br from-slate-50 to-blue-50/50 border border-slate-200 p-3 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 uppercase tracking-wider">
            <span className="flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-blue-600" />
              Target Exams
            </span>
            <Link href="/exams" className="text-[10px] text-blue-600 hover:underline lowercase font-medium">
              view all
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <Link
              href="/exams/ugc-net"
              className={cn(
                'rounded-lg p-1.5 text-center text-[11px] font-bold transition-all border block',
                pathname.includes('ugc-net') || pathname.includes('paper-1')
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : 'bg-white text-emerald-800 border-emerald-200 hover:bg-emerald-50'
              )}
            >
              UGC NET
            </Link>
            <Link
              href="/exams/bihar-stet-2026"
              className={cn(
                'rounded-lg p-1.5 text-center text-[11px] font-bold transition-all border block',
                pathname.includes('stet')
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-blue-50'
              )}
            >
              STET 26
            </Link>
            <Link
              href="/bpsc-tre"
              className={cn(
                'rounded-lg p-1.5 text-center text-[11px] font-bold transition-all border block',
                pathname.includes('bpsc')
                  ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                  : 'bg-white text-amber-800 border-amber-200 hover:bg-amber-50'
              )}
            >
              BPSC 4.0
            </Link>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const baseHref = item.href.split('?')[0];
            const isActive =
              baseHref === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(baseHref);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? item.isBpsc
                      ? 'bg-amber-600 text-white shadow-sm'
                      : item.isNet
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-blue-600 text-white shadow-sm'
                    : item.isBpsc
                      ? 'text-amber-800 hover:bg-amber-50 hover:text-amber-950 font-semibold'
                      : item.isNet
                        ? 'text-emerald-800 hover:bg-emerald-50 font-semibold'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={cn(
                      'h-4 w-4',
                      isActive ? 'text-white' : item.isBpsc ? 'text-amber-600' : 'text-slate-400'
                    )}
                  />
                  <span>{item.label}</span>
                </div>
                {item.isBpsc && !isActive && (
                  <span className="text-[10px] bg-amber-100 text-amber-800 font-extrabold px-1.5 py-0.2 rounded">
                    NEW
                  </span>
                )}
                {isActive && <ChevronRight className="h-3.5 w-3.5 opacity-80" />}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Daily Study Goal Card & Logout */}
      <div className="space-y-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-700">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-blue-600" />
              Daily Goal
            </span>
            <span className="font-semibold text-slate-900">18 / 30 mins</span>
          </div>
          <Progress value={60} indicatorColor="bg-blue-600" />
          <div className="text-[11px] text-slate-500 leading-tight">
            Keep it up! 12 more minutes to hit your goal.
          </div>
        </div>

        <button
          onClick={handleLogout}
          type="button"
          className="w-full flex items-center justify-center gap-2 rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

