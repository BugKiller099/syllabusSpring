import type { Metadata } from 'next';
import { Suspense } from 'react';
import './globals.css';
import 'katex/dist/katex.min.css';
import { Navbar } from '@/components/navigation/Navbar';

export const metadata: Metadata = {
  title: 'SyllabusSpring — Free, Chapter-Wise Exam Preparation Platform',
  description:
    'Prepare for Bihar STET 2026 and competitive examinations with structured revision notes, authentic past-year questions (PYQs), and full simulated CBT tests.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-900">
        <Suspense fallback={<div className="h-16 border-b border-slate-200 bg-white" />}>
          <Navbar />
        </Suspense>
        <Suspense fallback={<div className="flex-1 p-8 text-center text-slate-400">Loading...</div>}>
          <div className="flex-1">{children}</div>
        </Suspense>
      </body>
    </html>
  );
}
