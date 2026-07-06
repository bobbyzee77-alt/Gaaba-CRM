'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Layout } from '@/components/layout/Layout';
import { Search } from 'lucide-react';

export default function ProductionPage() {
  const [search, setSearch] = useState('');
  const { data, isLoading } = useQuery({
    queryKey: ['production', search],
    queryFn: async () => {
      const res = await api.get(`/api/production?search=${search}`);
      return res.data;
    },
  });

  const statusColors: Record<string, string> = {
    PENDING: 'bg-zinc-600/20 text-zinc-400', MATERIALS_READY: 'bg-blue-600/20 text-blue-400',
    IN_PROGRESS: 'bg-yellow-600/20 text-yellow-400', QUALITY_CHECK: 'bg-purple-600/20 text-purple-400',
    COMPLETED: 'bg-green-600/20 text-green-400', DELAYED: 'bg-red-600/20 text-red-400',
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div><h1 className="text-3xl font-bold text-white">Production</h1><p className="text-zinc-400 mt-1">Monitor manufacturing progress</p></div>
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input type="text" placeholder="Search production..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-600" />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {isLoading ? <p className="text-zinc-500">Loading...</p> :
           data?.data?.length === 0 ? <p className="text-zinc-500">No production orders found</p> :
           data?.data?.map((prod: any) => (
            <div key={prod.id} className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
              <div className="flex items-center justify-between mb-4">
                <div><p className="text-sm text-zinc-500">Order</p><p className="text-lg font-semibold text-white">{prod.order?.orderNumber}</p></div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[prod.status] || 'bg-zinc-600/20 text-zinc-400'}`}>{prod.status}</span>
              </div>
              <div className="space-y-4">
                <div><div className="flex justify-between text-sm mb-1"><span className="text-zinc-400">Completion</span><span className="text-white">{prod.completionPercentage}%</span></div>
                  <div className="w-full bg-zinc-800 rounded-full h-2"><div className="bg-red-600 h-2 rounded-full transition-all" style={{ width: `${prod.completionPercentage}%` }}></div></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-xs text-zinc-500">Estimated Completion</p><p className="text-sm text-white">{prod.estimatedCompletionDate ? new Date(prod.estimatedCompletionDate).toLocaleDateString() : 'Not set'}</p></div>
                  <div><p className="text-xs text-zinc-500">Workers</p><p className="text-sm text-white">{prod.assignedWorkers?.length || 0} assigned</p></div>
                </div>
                {prod.delayReason && (
                  <div className="p-3 bg-red-600/10 border border-red-600/20 rounded-lg">
                    <p className="text-xs text-red-400 font-medium">Delay: {prod.delayReason}</p>
                    {prod.delayDays && <p className="text-xs text-red-400 mt-1">+{prod.delayDays} days</p>}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
