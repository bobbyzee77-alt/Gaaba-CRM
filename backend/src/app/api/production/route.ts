import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/middleware';
import { successResponse, errorResponse, getPaginationParams } from '@/lib/api-utils';

export const GET = withAuth(async (req) => {
  try {
    const { searchParams } = new URL(req.url);
    const { page, limit, skip } = getPaginationParams(searchParams);
    const search = searchParams.get('search') || '';

    const where: any = {};
    if (search) {
      where.order = {
        orderNumber: { contains: search, mode: 'insensitive' },
      };
    }

    const [productions, total] = await Promise.all([
      prisma.production.findMany({
        where,
        include: {
          order: { select: { id: true, orderNumber: true, status: true } },
          items: { include: { product: { select: { id: true, name: true, sku: true } } } },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.production.count({ where }),
    ]);

    return successResponse(productions, undefined, {
      page, limit, total, totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    return errorResponse('Failed to fetch production data', 500);
  }
});
