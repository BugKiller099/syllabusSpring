import React from 'react';
import { ReviewQueueClient } from './ReviewQueueClient';
import { AdminSidebar } from '@/components/navigation/AdminSidebar';

export default function ReviewQueuePage() {
  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <AdminSidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <ReviewQueueClient />
      </main>
    </div>
  );
}

