import React from 'react';
import { ShortNotesHub } from '@/components/notes/ShortNotesHub';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';

export default function NotesPage() {
  return (
    <div className="flex min-h-screen bg-slate-950">
      <StudentSidebar className="hidden lg:flex border-slate-800 bg-slate-900 text-slate-300" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <ShortNotesHub />
      </main>
    </div>
  );
}

