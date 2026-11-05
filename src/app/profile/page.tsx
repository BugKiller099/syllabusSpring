'use client';

import React, { useState } from 'react';
import { User, Clock, Languages, GraduationCap, CheckCircle2 } from 'lucide-react';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function ProfilePage() {
  const [fullName, setFullName] = useState('Bihar STET Aspirant');
  const [dailyGoal, setDailyGoal] = useState('30');
  const [preferredLang, setPreferredLang] = useState('en');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
        <div>
          <Badge variant="outline" className="bg-slate-100 text-slate-800">
            Account Preferences
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
            Student Profile & Settings
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Manage your personal study targets, notifications, and preferred language.
          </p>
        </div>

        {saved && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-semibold text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>Profile and study goals updated successfully!</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full max-w-md rounded-lg border border-slate-200 p-2.5 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Email</label>
                <input
                  type="email"
                  value="student@example.com"
                  disabled
                  className="w-full max-w-md rounded-lg border border-slate-200 bg-slate-100 p-2.5 text-xs text-slate-500 cursor-not-allowed"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">Study Goals & Experience</CardTitle>
              <CardDescription>Customize your daily learning parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Daily Study Goal (Minutes)
                </label>
                <select
                  value={dailyGoal}
                  onChange={(e) => setDailyGoal(e.target.value)}
                  className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-800"
                >
                  <option value="15">15 Minutes / Day</option>
                  <option value="30">30 Minutes / Day (Recommended)</option>
                  <option value="45">45 Minutes / Day</option>
                  <option value="60">60 Minutes / Day</option>
                  <option value="90">90 Minutes / Day (Intensive)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Preferred Question & Explanation Language
                </label>
                <select
                  value={preferredLang}
                  onChange={(e) => setPreferredLang(e.target.value)}
                  className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-800"
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi (हिन्दी)</option>
                </select>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white text-xs">
              Save Preferences
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}

