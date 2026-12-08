'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BookOpen,
  GraduationCap,
  FileText,
  AlertCircle,
  Bookmark,
  BarChart3,
  PenTool,
  User,
  Menu,
  X,
  LogOut,
  Flame,
  Shield,
  Award,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const isPublicPage = ['/', '/about', '/login', '/register'].includes(pathname);
  const isWorkspaceArea =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/mistakes') ||
    pathname.startsWith('/bookmarks') ||
    pathname.startsWith('/profile');

  const handleSignOut = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      const supabase = createClient();
      await supabase.auth.signOut();
    } finally {
      router.push('/login');
      router.refresh();
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/" className="flex items-center gap-2 font-bold text-slate-900 text-base sm:text-lg tracking-tight">
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm flex-shrink-0">
              <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <span className="truncate">Syllabus<span className="text-blue-600">Spring</span></span>
          </Link>

          <div className="hidden lg:flex items-center ml-2">
            <Badge variant="outline" className="bg-slate-50 text-slate-700 border-slate-200 text-xs py-0.5">
              Bihar STET 2026 Ready
            </Badge>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-5 text-sm font-medium">
          {isPublicPage ? (
            <>
              <Link
                href="/bpsc-tre"
                className={cn(
                  'flex items-center gap-1.5 font-bold transition-colors px-2.5 py-1 rounded-md text-xs',
                  pathname.startsWith('/bpsc-tre')
                    ? 'bg-amber-100 text-amber-950 shadow-xs'
                    : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                )}
              >
                <Award className="w-3.5 h-3.5 text-amber-600" />
                BPSC TRE 4.0
              </Link>
              <Link href="/notes" className={cn('flex items-center gap-1.5 transition-colors', pathname.startsWith('/notes') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600')}>
                <Flame className="w-4 h-4 text-rose-500 fill-rose-500" />
                Short Notes
              </Link>
              <Link href="/exams/bihar-stet-2026" className="text-slate-600 hover:text-blue-600 transition-colors">
                Explore Syllabus
              </Link>
              <Link href="/pyq-explorer" className="text-slate-600 hover:text-blue-600 transition-colors">
                PYQs
              </Link>
              <Link href="/about" className="text-slate-600 hover:text-blue-600 transition-colors">
                About
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/dashboard"
                className={pathname.startsWith('/dashboard') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'}
              >
                Dashboard
              </Link>
              <Link
                href="/bpsc-tre"
                className={cn(
                  'flex items-center gap-1 font-bold transition-colors px-2 py-0.5 rounded text-xs',
                  pathname.startsWith('/bpsc-tre')
                    ? 'bg-amber-100 text-amber-950'
                    : 'text-amber-700 hover:bg-amber-50 hover:text-amber-800'
                )}
              >
                <Award className="w-3.5 h-3.5 text-amber-600" />
                BPSC TRE 4.0
              </Link>
              <Link
                href="/notes"
                className={cn('flex items-center gap-1 transition-colors', pathname.startsWith('/notes') ? 'text-rose-600 font-semibold' : 'text-slate-600 hover:text-rose-600')}
              >
                <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                Short Notes
              </Link>
              <Link
                href="/exams/bihar-stet-2026"
                className={pathname.startsWith('/exams') || pathname.startsWith('/chapters') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'}
              >
                Syllabus
              </Link>
              <Link
                href="/pyq-explorer"
                className={pathname.startsWith('/pyq-explorer') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'}
              >
                PYQ Explorer
              </Link>
              <Link
                href="/mistakes"
                className={pathname.startsWith('/mistakes') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'}
              >
                Mistakes
              </Link>
              <Link
                href="/analytics"
                className={pathname.startsWith('/analytics') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'}
              >
                Analytics
              </Link>
            </>
          )}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {isWorkspaceArea ? (
            <>
              {pathname.startsWith('/admin') ? (
                <Link href="/dashboard">
                  <Button variant="outline" size="sm" className="text-xs">
                    Student Workspace
                  </Button>
                </Link>
              ) : (
                <Link href="/admin">
                  <Button variant="ghost" size="sm" className="text-xs text-slate-500 hover:text-slate-900">
                    Admin Portal
                  </Button>
                </Link>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={handleSignOut}
                className="text-xs border-slate-200 text-slate-700 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200"
              >
                <LogOut className="h-3.5 w-3.5 mr-1" />
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Link href="/admin">
                <Button variant="ghost" size="sm" className="text-xs text-slate-500 hover:text-slate-900">
                  Admin Portal
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="sm">
                  Log in
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                  Student Workspace
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-1.5">
          <Link href="/notes" className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 flex items-center gap-1 text-xs font-semibold">
            <Flame className="h-4 w-4 fill-rose-500" />
            <span>Notes</span>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-1 divide-y divide-slate-100 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="py-2 space-y-1">
            <Link
              href="/bpsc-tre"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition',
                pathname.startsWith('/bpsc-tre')
                  ? 'bg-amber-100 text-amber-950 shadow-xs'
                  : 'bg-amber-50/80 text-amber-900 hover:bg-amber-100'
              )}
            >
              <Award className="h-4 w-4 text-amber-600" />
              <span>BPSC TRE 4.0 Portal (PGT CS)</span>
              <span className="ml-auto text-[10px] bg-amber-200 text-amber-900 font-extrabold px-1.5 py-0.5 rounded">NEW</span>
            </Link>

            <Link
              href="/notes"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition',
                pathname.startsWith('/notes')
                  ? 'bg-rose-50 text-rose-700'
                  : 'text-slate-800 hover:bg-slate-50'
              )}
            >
              <Flame className="h-4 w-4 text-rose-500 fill-rose-500" />
              <span>Short Notes (CuriousBytes 17 Units)</span>
              <span className="ml-auto text-[10px] bg-rose-100 text-rose-700 font-bold px-1.5 py-0.5 rounded">NEW</span>
            </Link>

            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition',
                pathname === '/dashboard'
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              )}
            >
              <GraduationCap className="h-4 w-4 text-blue-600" />
              <span>Dashboard</span>
            </Link>

            <Link
              href="/exams/bihar-stet-2026"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition',
                pathname.startsWith('/exams') || pathname.startsWith('/chapters')
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              )}
            >
              <BookOpen className="h-4 w-4 text-slate-500" />
              <span>Syllabus Explorer</span>
            </Link>

            <Link
              href="/pyq-explorer"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition',
                pathname.startsWith('/pyq-explorer')
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              )}
            >
              <FileText className="h-4 w-4 text-slate-500" />
              <span>PYQ Explorer (749 PYQs)</span>
            </Link>

            <Link
              href="/practice"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition',
                pathname.startsWith('/practice')
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              )}
            >
              <PenTool className="h-4 w-4 text-slate-500" />
              <span>Practice & Quizzes</span>
            </Link>

            <Link
              href="/mistakes"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition',
                pathname.startsWith('/mistakes')
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              )}
            >
              <AlertCircle className="h-4 w-4 text-slate-500" />
              <span>Mistake Notebook</span>
            </Link>

            <Link
              href="/bookmarks"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition',
                pathname.startsWith('/bookmarks')
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              )}
            >
              <Bookmark className="h-4 w-4 text-slate-500" />
              <span>Saved Bookmarks</span>
            </Link>

            <Link
              href="/analytics"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition',
                pathname.startsWith('/analytics')
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              )}
            >
              <BarChart3 className="h-4 w-4 text-slate-500" />
              <span>Exam Intelligence & Weightage</span>
            </Link>

            <Link
              href="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition',
                pathname.startsWith('/profile')
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              )}
            >
              <User className="h-4 w-4 text-slate-500" />
              <span>Profile & Study Goals</span>
            </Link>
          </div>

          <div className="pt-3 pb-1 space-y-2">
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-purple-700 hover:bg-purple-50 rounded-lg"
            >
              <Shield className="h-4 w-4 text-purple-600" />
              <span>Editorial / Admin Console</span>
            </Link>

            {isWorkspaceArea ? (
              <Button
                variant="outline"
                className="w-full text-rose-700 border-rose-200 hover:bg-rose-50 justify-center mt-2"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleSignOut();
                }}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            ) : (
              <div className="grid grid-cols-2 gap-2 mt-2">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full text-xs">
                    Log In
                  </Button>
                </Link>
                <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full bg-blue-600 text-white text-xs">
                    Workspace
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
