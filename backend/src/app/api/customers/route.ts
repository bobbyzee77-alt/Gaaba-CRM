import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/middleware';
import { customerSchema } from '@/lib/validation';
import { successResponse, errorResponse, getPaginationParams, getSearchParams } from '@/lib/api-utils';

export const GET = withAuth(async (req) => {
  try {
    const { searchParams } = new URL(req.url);
    const { page, limit, skip } = getPaginationParams(searchParams);
    const { search } = getSearchParams(searchParams);

    const where: any = {};
    if (search) {
      where.OR = [
        { companyName: { contains: search, mode: 'insensitive' } },
        { contactPerson: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [customers, total] = await Promise.all([
      prisma.customer.findMany({
        where,
        include: {
          assignedTo: { select: { id: true, firstName: true, lastName: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.customer.count({ where }),
    ]);

    return successResponse(customers, undefined, {
      page, limit, total, totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    return errorResponse('Failed to fetch customers', 500);
  }
});

export const POST = withAuth(async (req) => {
  try {
    const body = await req.json();
    const validated = customerSchema.safeParse(body);

    if (!validated.success) {
      return errorResponse(validated.error.errors[0].message);
    }

    const customer = await prisma.customer.create({
      data: {
        ...validated.data,
        assignedToId: req.user?.userId,
      },
      include: {
        assignedTo: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    return successResponse(customer, 'Customer created successfully');
  } catch (error) {
    return errorResponse('Failed to create customer', 500);
  }
});
