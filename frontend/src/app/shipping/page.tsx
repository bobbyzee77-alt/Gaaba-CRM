'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Layout } from '@/components/layout/Layout';
import { Search } from 'lucide-react';

export default function ShippingPage() {
  const [search, setSearch] = useState('');
  const { data, isLoading } = useQuery({
    queryKey: ['shipping', search],
    queryFn: async () => {
      const res = await api.get(`/api/shipping?search=${search}`);
      return res.data;
    },
  });

  const statusColors: Record<string, string> = {
    PENDING: 'bg-zinc-600/20 text-zinc-400', IN_TRANSIT: 'bg-blue-600/20 text-blue-400',
    CUSTOMS: 'bg-yellow-600/20 text-yellow-400', DELIVERED: 'bg-green-600/20 text-green-400',
    RETURNED: 'bg-red-600/20 text-red-400',
  };

  const methodIcons: Record<string, string> = { AIR: '✈️', SEA: '🚢', COURIER: '📦', CONTAINER: '📋' };

  return (
    <Layout>
      <div className="space-y-6">
        <div><h1 className="text-3xl font-bold text-white">Shipping</h1><p className="text-zinc-400 mt-1">Track shipments and deliveries</p></div>
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input type="text" placeholder="Search shipments..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-600" />
          </div>
        </div>
        <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
          <table className="w-full">
            <thead><tr className="border-b border-zinc-800">
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Order</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Method</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Carrier</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Tracking</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Status</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Est. Delivery</th>
            </tr></thead>
            <tbody>
              {isLoading ? <tr><td colSpan={6} className="px-6 py-8 text-center text-zinc-500">Loading...</td></tr> :
               data?.data?.length === 0 ? <tr><td colSpan={6} className="px-6 py-8 text-center text-zinc-500">No shipments found</td></tr> :
               data?.data?.map((shipment: any) => (
                <tr key={shipment.id} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-white">{shipment.order?.orderNumber}</td>
                  <td className="px-6 py-4"><span className="text-lg">{methodIcons[shipment.method] || '📦'}</span> <span className="text-sm text-zinc-400">{shipment.method}</span></td>
                  <td className="px-6 py-4 text-sm text-white">{shipment.carrier || '-'}</td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{shipment.trackingNumber || '-'}</td>
                  <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[shipment.status] || 'bg-zinc-600/20 text-zinc-400'}`}>{shipment.status}</span></td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{shipment.estimatedDelivery ? new Date(shipment.estimatedDelivery).toLocaleDateString() : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
