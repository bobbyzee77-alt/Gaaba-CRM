import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/middleware';
import { successResponse, errorResponse } from '@/lib/api-utils';

export const GET = withAuth(async (req) => {
  try {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [
      totalLeads,
      activeCustomers,
      monthlySales,
      pendingQuotations,
      pendingOrders,
      productionActive,
      recentActivities,
      followUpsDue,
    ] = await Promise.all([
      prisma.lead.count(),
      prisma.customer.count(),
      prisma.order.aggregate({
        where: {
          createdAt: { gte: monthStart, lte: monthEnd },
          status: { not: 'CANCELLED' },
        },
        _sum: { total: true },
      }),
      prisma.quotation.count({ where: { status: { in: ['DRAFT', 'SENT'] } } }),
      prisma.order.count({ where: { status: { in: ['NEW', 'APPROVED', 'PRODUCTION', 'QUALITY_CHECK', 'PACKED'] } } }),
      prisma.production.count({ where: { status: { not: 'COMPLETED' } } }),
      prisma.activity.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { firstName: true, lastName: true } } },
      }),
      prisma.lead.findMany({
        where: {
          nextFollowUpDate: { gte: today, lt: tomorrow },
          status: { not: 'WON' },
        },
        take: 5,
        orderBy: { priority: 'desc' },
      }),
    ]);

    return successResponse({
      totalLeads,
      activeCustomers,
      monthlySales: monthlySales._sum.total || 0,
      pendingQuotations,
      pendingOrders,
      productionActive,
      recentActivities,
      followUpsDue,
    });
  } catch (error) {
    return errorResponse('Failed to fetch dashboard data', 500);
  }
});
