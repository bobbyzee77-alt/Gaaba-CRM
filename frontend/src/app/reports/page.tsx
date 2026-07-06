'use client';

import { Layout } from '@/components/layout/Layout';
import { BarChart3, Download } from 'lucide-react';

export default function ReportsPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h1 className="text-3xl font-bold text-white">Reports</h1><p className="text-zinc-400 mt-1">Generate business reports and analytics</p></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Sales Report', desc: 'Monthly and yearly sales analysis', icon: BarChart3 },
            { title: 'Lead Conversion', desc: 'Lead to customer conversion rates', icon: BarChart3 },
            { title: 'Product Performance', desc: 'Top selling products and categories', icon: BarChart3 },
            { title: 'Revenue by Country', desc: 'Geographic revenue distribution', icon: BarChart3 },
            { title: 'Employee Performance', desc: 'Sales team performance metrics', icon: BarChart3 },
            { title: 'Production Efficiency', desc: 'Manufacturing output analysis', icon: BarChart3 },
          ].map((report) => (
            <div key={report.title} className="bg-zinc-900 rounded-lg border border-zinc-800 p-6 hover:border-red-600/50 transition-colors cursor-pointer">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{report.title}</h3>
                  <p className="text-sm text-zinc-500">{report.desc}</p>
                </div>
                <Download size={20} className="text-zinc-500" />
              </div>
              <div className="mt-4 flex gap-2">
                <button className="px-3 py-1 bg-zinc-800 rounded text-xs text-zinc-400 hover:text-white transition-colors">PDF</button>
                <button className="px-3 py-1 bg-zinc-800 rounded text-xs text-zinc-400 hover:text-white transition-colors">Excel</button>
                <button className="px-3 py-1 bg-zinc-800 rounded text-xs text-zinc-400 hover:text-white transition-colors">CSV</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
