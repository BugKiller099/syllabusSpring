'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { GraduationCap, Lock, Mail, AlertCircle, Shield, ArrowRight, CheckCircle2, Sparkles, Key } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase/client';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get('returnUrl');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const supabase = createClient();
      let res = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      // If email is not confirmed, auto-confirm via admin API and retry
      if (res.error && res.error.message.toLowerCase().includes('email not confirmed')) {
        try {
          await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email.trim(), password }),
          });
          res = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });
        } catch {
          // Continue to error display if retry fails
        }
      }

      if (res.error) {
        setErrorMessage(res.error.message);
        setLoading(false);
        return;
      }

      // Check role or default to student
      const user = res.data.user;
      const isAdmin = user?.email?.toLowerCase().includes('admin') || user?.email === 'myashifjamal@gmail.com';
      const role = isAdmin ? 'admin' : 'student';

      // Synchronize demo session cookie
      await fetch('/api/auth/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      });

      setSuccessMessage('Authentication verified! Redirecting to workspace...');
      const target = returnUrl || (isAdmin ? '/admin' : '/dashboard');
      setTimeout(() => {
        router.push(target);
        router.refresh();
      }, 350);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Login failed. Please check credentials or use Fast Access mode.');
      setLoading(false);
    }
  };

  const handleDemoAccess = async (role: 'student' | 'admin') => {
    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(`Entering as verified ${role === 'admin' ? 'Administrator' : 'Student'}...`);

    try {
      const demoEmail = role === 'admin' ? 'admin@syllabusspring.in' : 'student@syllabusspring.in';
      const demoPass = role === 'admin' ? 'AdminPassword123!' : 'Password123!';

      // 1. Set server cookie session
      await fetch('/api/auth/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      });

      // 2. Also authenticate browser Supabase client
      const supabase = createClient();
      await supabase.auth.signInWithPassword({
        email: demoEmail,
        password: demoPass,
      }).catch(() => {
        // Fallback to cookie session if network drops
      });

      const target = returnUrl || (role === 'admin' ? '/admin' : '/dashboard');
      setTimeout(() => {
        router.push(target);
        router.refresh();
      }, 300);
    } catch (err: any) {
      // In worst-case fallback, redirect directly
      const target = returnUrl || (role === 'admin' ? '/admin' : '/dashboard');
      router.push(target);
    } finally {
      setTimeout(() => setLoading(false), 800);
    }
  };

  const fillCredentials = (type: 'student' | 'admin') => {
    if (type === 'student') {
      setEmail('student@syllabusspring.in');
      setPassword('Password123!');
    } else {
      setEmail('admin@syllabusspring.in');
      setPassword('AdminPassword123!');
    }
    setErrorMessage(null);
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
      {/* Brand & Heading */}
      <div className="text-center space-y-2">
        <Link href="/" className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm hover:scale-105 transition-transform">
          <GraduationCap className="h-6 w-6" />
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Sign In to SyllabusSpring
        </h1>
        <p className="text-xs text-slate-500">
          Bihar STET 2026 Examination & Learning Portal
        </p>
      </div>

      {/* Return URL Alert */}
      {returnUrl && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-800 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 flex-shrink-0 text-amber-600" />
          <span>Sign in required to view <strong>{returnUrl}</strong></span>
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 flex items-start gap-2">
          <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5 text-rose-600" />
          <div className="space-y-1">
            <span className="font-medium">{errorMessage}</span>
            <div className="text-[11px] text-rose-600">
              Tip: Click &quot;Enter as Student&quot; below for instant one-click verified access.
            </div>
          </div>
        </div>
      )}

      {/* Success Message */}
      {successMessage && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Fast Access Mode (1-Click Login) */}
      <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50/60 to-indigo-50/50 p-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            Instant 1-Click Access
          </span>
          <span className="text-[10px] text-blue-600 font-semibold bg-white px-2 py-0.5 rounded-full border border-blue-100">
            No Password Required
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            disabled={loading}
            onClick={() => handleDemoAccess('student')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2 shadow-xs"
          >
            Enter as Student
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={loading}
            onClick={() => handleDemoAccess('admin')}
            className="w-full border-purple-200 bg-white hover:bg-purple-50 text-purple-700 text-xs font-semibold py-2"
          >
            <Shield className="h-3.5 w-3.5 mr-1 text-purple-600" />
            Admin Portal
          </Button>
        </div>
      </div>

      <div className="relative flex py-1 items-center">
        <div className="flex-grow border-t border-slate-200"></div>
        <span className="flex-shrink mx-3 text-[11px] text-slate-400 font-medium">Or enter credentials</span>
        <div className="flex-grow border-t border-slate-200"></div>
      </div>

      {/* Credential Quick-Fill Badges */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-slate-500">
        <span className="flex items-center gap-1 font-medium text-slate-600">
          <Key className="h-3 w-3 text-slate-400" />
          Quick auto-fill:
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => fillCredentials('student')}
            className="px-2 py-0.5 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-mono transition"
          >
            Student
          </button>
          <button
            type="button"
            onClick={() => fillCredentials('admin')}
            className="px-2 py-0.5 rounded border border-purple-200 bg-purple-50 hover:bg-purple-100 text-purple-700 font-mono transition"
          >
            Admin
          </button>
        </div>
      </div>

      {/* Email / Password Form */}
      <form onSubmit={handleLogin} className="space-y-4 text-xs">
        <div>
          <label className="block text-slate-700 font-semibold mb-1">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@syllabusspring.in"
              required
              className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-slate-700 font-semibold mb-1">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2"
        >
          {loading ? 'Authenticating...' : 'Sign In With Email'}
          <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
        </Button>
      </form>

      {/* Footer links */}
      <div className="pt-2 border-t border-slate-100 text-center text-xs text-slate-500 space-y-1">
        <div>
          New to SyllabusSpring?{' '}
          <Link href="/register" className="font-semibold text-blue-600 hover:underline">
            Create Free Account
          </Link>
        </div>
        <div>
          <Link href="/" className="text-slate-400 hover:text-slate-600 text-[11px]">
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <Suspense fallback={
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
          Loading authentication console...
        </div>
      }>
        <LoginForm />
      </Suspense>
    </div>
  );
}
