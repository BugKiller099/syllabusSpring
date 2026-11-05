'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GraduationCap, Lock, Mail, User, AlertCircle, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase/client';

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      // 1. Call server API to create/verify user without email confirmation roadblock
      const regRes = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          password,
          fullName: fullName.trim() || 'Bihar STET Aspirant',
        }),
      });

      const regData = await regRes.json();

      if (!regRes.ok || !regData.success) {
        setErrorMessage(regData.error || 'Failed to register account.');
        setLoading(false);
        return;
      }

      setSuccessMessage('Account created and verified! Signing you in...');

      // 2. Sign in to establish client session
      const supabase = createClient();
      await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      // 3. Ensure student demo session cookie is set
      await fetch('/api/auth/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: 'student' }),
      });

      setTimeout(() => {
        router.push('/dashboard');
        router.refresh();
      }, 400);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Unexpected registration issue. Please try again or use Fast Access mode.');
      setLoading(false);
    }
  };

  const handleInstantGuest = async () => {
    setLoading(true);
    await fetch('/api/auth/demo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'student' }),
    });
    router.push('/dashboard');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        {/* Brand & Heading */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm hover:scale-105 transition-transform">
            <GraduationCap className="h-6 w-6" />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Create Free Student Account
          </h1>
          <p className="text-xs text-slate-500">
            Bihar STET 2026 • 100% Free • Instant Activation
          </p>
        </div>

        {/* Error message */}
        {errorMessage && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 flex items-start gap-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5 text-rose-600" />
            <div className="space-y-1">
              <span>{errorMessage}</span>
              <div className="text-[11px] text-rose-600">
                You can also enter directly using the Instant Guest Access button below.
              </div>
            </div>
          </div>
        )}

        {/* Success message */}
        {successMessage && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-600" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Fast Access Bypass */}
        <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50/70 to-indigo-50/50 p-3 text-center space-y-2">
          <div className="text-xs text-slate-700 font-medium">
            Just want to explore the questions and notes immediately?
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={loading}
            onClick={handleInstantGuest}
            className="w-full border-blue-200 bg-white text-blue-700 hover:bg-blue-50 text-xs font-semibold"
          >
            <Sparkles className="h-3.5 w-3.5 mr-1 text-blue-600" />
            Instant Student Access (Skip Registration)
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 font-semibold mb-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Aspirant Name"
                required
                className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aspirant@example.com"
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
                placeholder="Choose a password (min 6 chars)"
                required
                minLength={6}
                className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2"
          >
            {loading ? 'Creating Verified Account...' : 'Create Account & Enter'}
            <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
          </Button>
        </form>

        <div className="text-center text-xs text-slate-500 space-y-1">
          <div>
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-blue-600 hover:underline">
              Sign In
            </Link>
          </div>
          <div>
            <Link href="/" className="text-slate-400 hover:text-slate-600 text-[11px]">
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
