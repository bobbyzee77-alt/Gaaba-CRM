'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Layout } from '@/components/layout/Layout';
import { StatCard } from '@/components/dashboard/StatCard';
import { Users, FileText, ShoppingBag, Package, TrendingUp, AlertCircle, Clock } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function DashboardPage() {
  const { data: statsData } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const res = await api.get('/api/dashboard');
      return res.data.data;
    },
    refetchInterval: 30000,
  });

  const stats = [
    { title: 'Total Leads', value: statsData?.totalLeads || 0, icon: Users, color: 'blue' as const },
    { title: 'Active Customers', value: statsData?.activeCustomers || 0, icon: Users, color: 'green' as const },
    { title: 'Pending Quotations', value: statsData?.pendingQuotations || 0, icon: FileText, color: 'yellow' as const },
    { title: 'Pending Orders', value: statsData?.pendingOrders || 0, icon: ShoppingBag, color: 'red' as const },
    { title: 'Monthly Sales', value: formatCurrency(statsData?.monthlySales || 0), icon: TrendingUp, color: 'purple' as const },
    { title: 'Production Active', value: statsData?.productionActive || 0, icon: Package, color: 'orange' as const },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-zinc-400 mt-1">Welcome back to GAABA SPORT CRM</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat) => <StatCard key={stat.title} {...stat} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-zinc-900 rounded-lg p-6 border border-zinc-800">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activities</h3>
            <div className="space-y-3">
              {statsData?.recentActivities?.length > 0 ? statsData.recentActivities.map((activity: any) => (
                <div key={activity.id} className="flex items-start gap-3 p-3 bg-zinc-950 rounded-lg">
                  <Clock size={16} className="text-zinc-500 mt-1" />
                  <div>
                    <p className="text-sm text-white">{activity.description}</p>
                    <p className="text-xs text-zinc-500 mt-1">{new Date(activity.createdAt).toLocaleString()}</p>
                  </div>
                </div>
              )) : <p className="text-zinc-500 text-sm">No recent activities</p>}
            </div>
          </div>
          <div className="bg-zinc-900 rounded-lg p-6 border border-zinc-800">
            <h3 className="text-lg font-semibold text-white mb-4">Follow-ups Due Today</h3>
            <div className="space-y-3">
              {statsData?.followUpsDue?.length > 0 ? statsData.followUpsDue.map((followUp: any) => (
                <div key={followUp.id} className="flex items-center justify-between p-3 bg-zinc-950 rounded-lg">
                  <div>
                    <p className="text-sm text-white font-medium">{followUp.companyName}</p>
                    <p className="text-xs text-zinc-500">{followUp.contactPerson}</p>
                  </div>
                  <AlertCircle size={16} className="text-red-500" />
                </div>
              )) : <p className="text-zinc-500 text-sm">No follow-ups due today</p>}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
