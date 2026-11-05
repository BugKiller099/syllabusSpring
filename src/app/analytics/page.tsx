import React from 'react';
import { AnalyticsClient } from './AnalyticsClient';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';

export default function AnalyticsPage() {
  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <AnalyticsClient />
      </main>
    </div>
  );
}

