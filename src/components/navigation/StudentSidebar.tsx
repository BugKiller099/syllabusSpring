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
    { label: 'Syllabus Explorer', href: '/exams/bihar-stet-2026', icon: BookMarked },
    { label: 'Short Notes (CuriousBytes)', href: '/notes', icon: BookOpen },
    { label: 'PYQ Explorer', href: '/pyq-explorer', icon: FileText },
    { label: 'Practice & Quizzes', href: '/practice', icon: PenTool },
    { label: 'Mistake Notebook', href: '/mistakes', icon: AlertCircle },
    { label: 'Bookmarks', href: '/bookmarks', icon: Bookmark },
    { label: 'Analytics', href: '/analytics', icon: BarChart3 },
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
        {/* Active Exam Badge */}
        <div className="rounded-lg bg-blue-50/80 border border-blue-100 p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-800 uppercase tracking-wider">
            <GraduationCap className="h-4 w-4 text-blue-600" />
            Target Exam
          </div>
          <div className="mt-1 font-bold text-slate-900 text-sm">
            Bihar STET 2026
          </div>
          <div className="text-xs text-slate-500">
            Paper II — Computer Science
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon className={cn('h-4 w-4', isActive ? 'text-white' : 'text-slate-400')} />
                  <span>{item.label}</span>
                </div>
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

