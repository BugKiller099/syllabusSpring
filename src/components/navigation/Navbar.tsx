'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, GraduationCap, CheckCircle2, User, Menu, X, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { createClient } from '@/lib/supabase/client';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const isPublicPage = ['/', '/about', '/login', '/register'].includes(pathname);
  const isWorkspaceArea = pathname.startsWith('/dashboard') || pathname.startsWith('/admin') || pathname.startsWith('/mistakes') || pathname.startsWith('/bookmarks') || pathname.startsWith('/profile');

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
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 font-bold text-slate-900 text-lg tracking-tight">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span>Syllabus<span className="text-blue-600">Spring</span></span>
          </Link>

          <div className="hidden md:flex items-center ml-3">
            <Badge variant="outline" className="bg-slate-50 text-slate-700 border-slate-200 text-xs py-0.5">
              Bihar STET 2026 Ready
            </Badge>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {isPublicPage ? (
            <>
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
                Mistake Notebook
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
        <div className="flex md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-600 hover:text-slate-900"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-3">
          <Link
            href="/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-blue-600"
          >
            Dashboard
          </Link>
          <Link
            href="/exams/bihar-stet-2026"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-blue-600"
          >
            Syllabus Explorer
          </Link>
          <Link
            href="/pyq-explorer"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-blue-600"
          >
            PYQ Explorer
          </Link>
          <Link
            href="/mistakes"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-blue-600"
          >
            Mistake Notebook
          </Link>
          <Link
            href="/analytics"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-blue-600"
          >
            Analytics
          </Link>
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            {isWorkspaceArea ? (
              <Button
                variant="outline"
                className="w-full text-rose-700 border-rose-200 hover:bg-rose-50"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleSignOut();
                }}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    Log in
                  </Button>
                </Link>
                <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full bg-blue-600 text-white">
                    Start Studying
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

