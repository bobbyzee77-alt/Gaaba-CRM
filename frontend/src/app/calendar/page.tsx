'use client';

import { Layout } from '@/components/layout/Layout';
import { Calendar as CalendarIcon } from 'lucide-react';

export default function CalendarPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div><h1 className="text-3xl font-bold text-white">Calendar</h1><p className="text-zinc-400 mt-1">Schedule and manage events</p></div>
        <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-8 text-center">
          <CalendarIcon size={48} className="text-zinc-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Calendar Module</h3>
          <p className="text-zinc-500">Full calendar integration coming soon. Manage meetings, calls, follow-ups, production deadlines, and shipment dates.</p>
        </div>
      </div>
    </Layout>
  );
}
