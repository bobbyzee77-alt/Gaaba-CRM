'use client';

import { Layout } from '@/components/layout/Layout';
import { MessageSquare } from 'lucide-react';

export default function WhatsAppPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div><h1 className="text-3xl font-bold text-white">WhatsApp</h1><p className="text-zinc-400 mt-1">Chat history and message templates</p></div>
        <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-8 text-center">
          <MessageSquare size={48} className="text-green-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">WhatsApp Integration</h3>
          <p className="text-zinc-500">Connect your WhatsApp Business API to manage conversations, send templates, and track message history.</p>
        </div>
      </div>
    </Layout>
  );
}
