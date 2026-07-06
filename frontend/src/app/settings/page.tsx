'use client';

import { Layout } from '@/components/layout/Layout';
import { Settings as SettingsIcon, Users, Bell, Shield, Database } from 'lucide-react';

export default function SettingsPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div><h1 className="text-3xl font-bold text-white">Settings</h1><p className="text-zinc-400 mt-1">Configure your CRM system</p></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'General Settings', desc: 'Company info, branding, defaults', icon: SettingsIcon },
            { title: 'User Management', desc: 'Manage team members and roles', icon: Users },
            { title: 'Notifications', desc: 'Email and in-app notification settings', icon: Bell },
            { title: 'Security', desc: 'Password policies, 2FA, audit logs', icon: Shield },
            { title: 'Integrations', desc: 'WhatsApp, email, and API settings', icon: Database },
          ].map((setting) => (
            <div key={setting.title} className="bg-zinc-900 rounded-lg border border-zinc-800 p-6 hover:border-red-600/50 transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-zinc-800 rounded-lg"><setting.icon size={24} className="text-red-500" /></div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{setting.title}</h3>
                  <p className="text-sm text-zinc-500">{setting.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
