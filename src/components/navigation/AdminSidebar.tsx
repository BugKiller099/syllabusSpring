'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  CheckSquare,
  GraduationCap,
  FileSpreadsheet,
  BookOpen,
  Layers,
  HelpCircle,
  FileText,
  Upload,
  Users,
  ChevronRight,
  ShieldAlert,
  LogOut,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { createClient } from '@/lib/supabase/client';

export function AdminSidebar() {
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

  const navLinks = [
    { label: 'Admin Overview', href: '/admin', icon: LayoutDashboard },
    { label: 'Human Review Queue', href: '/admin/review-queue', icon: CheckSquare, badge: '2 Pending' },
    { label: 'Exams', href: '/admin/exams', icon: GraduationCap },
    { label: 'Exam Papers', href: '/admin/papers', icon: FileSpreadsheet },
    { label: 'Subjects', href: '/admin/subjects', icon: BookOpen },
    { label: 'Chapters', href: '/admin/chapters', icon: Layers },
    { label: 'Topics', href: '/admin/topics', icon: Layers },
    { label: 'Question Bank', href: '/admin/questions', icon: HelpCircle },
    { label: 'Revision Notes', href: '/admin/notes', icon: FileText },
    { label: 'Content Imports', href: '/admin/imports', icon: Upload },
    { label: 'User Roles', href: '/admin/users', icon: Users },
  ];

  return (
    <aside className="w-64 flex-shrink-0 border-r border-slate-200 bg-white min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between">
      <div className="space-y-6">
        <div className="rounded-lg bg-slate-900 text-white p-3 space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
            <ShieldAlert className="h-4 w-4 text-amber-400" />
            Admin / Reviewer CMS
          </div>
          <div className="text-sm font-bold">Content Governance</div>
        </div>

        <nav className="space-y-1">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors',
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                )}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={cn('h-4 w-4', isActive ? 'text-white' : 'text-slate-400')} />
                  <span>{item.label}</span>
                </div>
                {item.badge ? (
                  <Badge variant={isActive ? 'default' : 'secondary'} className="text-[10px] bg-amber-100 text-amber-800 border-amber-200 py-0">
                    {item.badge}
                  </Badge>
                ) : (
                  isActive && <ChevronRight className="h-3.5 w-3.5 opacity-80" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-700 block">Governance Rule:</span>
          Zero AI-generated items reach students without explicit human approval.
        </div>

        <button
          onClick={handleLogout}
          type="button"
          className="w-full flex items-center justify-center gap-2 rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Exit Admin Session</span>
        </button>
      </div>
    </aside>
  );
}

