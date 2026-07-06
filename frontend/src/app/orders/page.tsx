'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Layout } from '@/components/layout/Layout';
import { Plus, Search } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function OrdersPage() {
  const [search, setSearch] = useState('');
  const { data, isLoading } = useQuery({
    queryKey: ['orders', search],
    queryFn: async () => {
      const res = await api.get(`/api/orders?search=${search}`);
      return res.data;
    },
  });

  const statusColors: Record<string, string> = {
    NEW: 'bg-blue-600/20 text-blue-400', APPROVED: 'bg-green-600/20 text-green-400',
    PRODUCTION: 'bg-yellow-600/20 text-yellow-400', QUALITY_CHECK: 'bg-purple-600/20 text-purple-400',
    PACKED: 'bg-orange-600/20 text-orange-400', SHIPPED: 'bg-cyan-600/20 text-cyan-400',
    DELIVERED: 'bg-green-600/20 text-green-400', COMPLETED: 'bg-green-600/20 text-green-400',
    CANCELLED: 'bg-red-600/20 text-red-400',
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h1 className="text-3xl font-bold text-white">Orders</h1><p className="text-zinc-400 mt-1">Track and manage orders</p></div>
          <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"><Plus size={18} /> New Order</button>
        </div>
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input type="text" placeholder="Search orders..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-600" />
          </div>
        </div>
        <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
          <table className="w-full">
            <thead><tr className="border-b border-zinc-800">
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Order #</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Customer</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Items</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Total</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Status</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Date</th>
            </tr></thead>
            <tbody>
              {isLoading ? <tr><td colSpan={6} className="px-6 py-8 text-center text-zinc-500">Loading...</td></tr> :
               data?.data?.length === 0 ? <tr><td colSpan={6} className="px-6 py-8 text-center text-zinc-500">No orders found</td></tr> :
               data?.data?.map((order: any) => (
                <tr key={order.id} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-white">{order.orderNumber}</td>
                  <td className="px-6 py-4"><div><p className="text-sm text-white">{order.customer?.companyName}</p><p className="text-xs text-zinc-500">{order.customer?.contactPerson}</p></div></td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{order.items?.length || 0} items</td>
                  <td className="px-6 py-4 text-sm font-medium text-white">{formatCurrency(order.total)} {order.currency}</td>
                  <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[order.status] || 'bg-zinc-600/20 text-zinc-400'}`}>{order.status}</span></td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{formatDate(order.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
