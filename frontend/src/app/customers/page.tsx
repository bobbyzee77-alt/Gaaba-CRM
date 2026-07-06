'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Layout } from '@/components/layout/Layout';
import { Plus, Search, MoreHorizontal } from 'lucide-react';

export default function CustomersPage() {
  const [search, setSearch] = useState('');
  const { data, isLoading } = useQuery({
    queryKey: ['customers', search],
    queryFn: async () => {
      const res = await api.get(`/api/customers?search=${search}`);
      return res.data;
    },
  });

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h1 className="text-3xl font-bold text-white">Customers</h1><p className="text-zinc-400 mt-1">Manage your customer relationships</p></div>
          <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"><Plus size={18} /> Add Customer</button>
        </div>
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input type="text" placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-600" />
          </div>
        </div>
        <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
          <table className="w-full">
            <thead><tr className="border-b border-zinc-800">
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Company</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Contact</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Email</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Phone</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Business Type</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Assigned</th>
              <th className="px-6 py-4"></th>
            </tr></thead>
            <tbody>
              {isLoading ? <tr><td colSpan={7} className="px-6 py-8 text-center text-zinc-500">Loading...</td></tr> :
               data?.data?.length === 0 ? <tr><td colSpan={7} className="px-6 py-8 text-center text-zinc-500">No customers found</td></tr> :
               data?.data?.map((customer: any) => (
                <tr key={customer.id} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                  <td className="px-6 py-4"><p className="text-sm font-medium text-white">{customer.companyName}</p></td>
                  <td className="px-6 py-4 text-sm text-white">{customer.contactPerson}</td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{customer.email}</td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{customer.phone || '-'}</td>
                  <td className="px-6 py-4"><span className="px-2 py-1 rounded-full text-xs font-medium bg-zinc-700/20 text-zinc-400">{customer.businessType}</span></td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{customer.assignedTo ? `${customer.assignedTo.firstName} ${customer.assignedTo.lastName}` : 'Unassigned'}</td>
                  <td className="px-6 py-4"><button className="text-zinc-400 hover:text-white transition-colors"><MoreHorizontal size={18} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
