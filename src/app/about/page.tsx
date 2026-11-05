import React from 'react';
import Link from 'next/link';
import { GraduationCap, ShieldCheck, HeartHandshake, BookOpen } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            About the Project
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-2">
            Why We Built SyllabusSpring
          </h1>
          <p className="text-base text-slate-600 mt-2 leading-relaxed">
            SyllabusSpring was founded with a singular purpose: to provide serious aspirants with a structured, academic, chapter-first exam preparation platform that is 100% free and free from dark patterns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 mb-2">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <CardTitle className="text-base font-bold">100% Free at Launch</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-slate-600 leading-relaxed">
              No paywalls, subscriptions, premium tiers, or locking tests behind fees. Every student preparing for competitive teacher eligibility examinations deserves open access to quality learning resources.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 mb-2">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <CardTitle className="text-base font-bold">Human-Verified Quality</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-slate-600 leading-relaxed">
              While AI assists editors in drafting structured notes and detailed step-by-step solutions, every single item is reviewed and verified by a human educator before publication.
            </CardContent>
          </Card>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Extensible Architecture</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Initially launched for <strong>Bihar STET 2026 Paper II (Computer Science & Art of Teaching)</strong>, SyllabusSpring's data models are completely modular. Other state exams (CTET, BPSC TRE, UP-TET) can be configured smoothly through administrative content tools without rewriting the core software.
          </p>
        </div>
      </div>
    </div>
  );
}

