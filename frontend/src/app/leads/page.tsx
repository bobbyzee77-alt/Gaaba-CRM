'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Layout } from '@/components/layout/Layout';
import { Plus, Search, MoreHorizontal } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function LeadsPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  const { data: leadsData, isLoading } = useQuery({
    queryKey: ['leads', search, status],
    queryFn: async () => {
      const res = await api.get(`/api/leads?search=${search}&status=${status}`);
      return res.data;
    },
  });

  const statusColors: Record<string, string> = {
    NEW: 'bg-blue-600/20 text-blue-400', CONTACTED: 'bg-yellow-600/20 text-yellow-400',
    QUALIFIED: 'bg-green-600/20 text-green-400', NEGOTIATION: 'bg-purple-600/20 text-purple-400',
    SAMPLE_SENT: 'bg-orange-600/20 text-orange-400', QUOTATION_SENT: 'bg-pink-600/20 text-pink-400',
    WON: 'bg-green-600/20 text-green-400', LOST: 'bg-red-600/20 text-red-400',
  };

  const priorityColors: Record<string, string> = {
    LOW: 'text-zinc-400', MEDIUM: 'text-yellow-400', HIGH: 'text-orange-400', URGENT: 'text-red-400',
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Leads</h1>
            <p className="text-zinc-400 mt-1">Manage your sales leads</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors">
            <Plus size={18} /> Add Lead
          </button>
        </div>
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input type="text" placeholder="Search leads..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-600" />
          </div>
          <select value={status} onChange={(e) => setStatus(e.target.value)}
            className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-red-600">
            <option value="">All Status</option>
            <option value="NEW">New</option><option value="CONTACTED">Contacted</option>
            <option value="QUALIFIED">Qualified</option><option value="NEGOTIATION">Negotiation</option>
            <option value="SAMPLE_SENT">Sample Sent</option><option value="QUOTATION_SENT">Quotation Sent</option>
            <option value="WON">Won</option><option value="LOST">Lost</option>
          </select>
        </div>
        <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
          <table className="w-full">
            <thead><tr className="border-b border-zinc-800">
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Company</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Contact</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Country</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Status</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Priority</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Next Follow-up</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Assigned</th>
              <th className="px-6 py-4"></th>
            </tr></thead>
            <tbody>
              {isLoading ? <tr><td colSpan={8} className="px-6 py-8 text-center text-zinc-500">Loading...</td></tr> :
               leadsData?.data?.length === 0 ? <tr><td colSpan={8} className="px-6 py-8 text-center text-zinc-500">No leads found</td></tr> :
               leadsData?.data?.map((lead: any) => (
                <tr key={lead.id} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                  <td className="px-6 py-4"><div><p className="text-sm font-medium text-white">{lead.companyName}</p><p className="text-xs text-zinc-500">{lead.businessType}</p></div></td>
                  <td className="px-6 py-4"><div><p className="text-sm text-white">{lead.contactPerson}</p><p className="text-xs text-zinc-500">{lead.email}</p></div></td>
                  <td className="px-6 py-4 text-sm text-white">{lead.country}</td>
                  <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[lead.status] || 'bg-zinc-600/20 text-zinc-400'}`}>{lead.status}</span></td>
                  <td className="px-6 py-4"><span className={`text-xs font-medium ${priorityColors[lead.priority] || 'text-zinc-400'}`}>{lead.priority}</span></td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{lead.nextFollowUpDate ? formatDate(lead.nextFollowUpDate) : '-'}</td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{lead.assignedTo ? `${lead.assignedTo.firstName} ${lead.assignedTo.lastName}` : 'Unassigned'}</td>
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
