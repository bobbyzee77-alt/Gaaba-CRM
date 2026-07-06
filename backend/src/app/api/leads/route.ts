import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/middleware';
import { leadSchema } from '@/lib/validation';
import { successResponse, errorResponse, getPaginationParams, getSearchParams } from '@/lib/api-utils';

export const GET = withAuth(async (req) => {
  try {
    const { searchParams } = new URL(req.url);
    const { page, limit, skip } = getPaginationParams(searchParams);
    const { search, sortBy, sortOrder, status } = getSearchParams(searchParams);

    const where: any = {};
    if (search) {
      where.OR = [
        { companyName: { contains: search, mode: 'insensitive' } },
        { contactPerson: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (status) where.status = status;

    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        include: {
          assignedTo: { select: { id: true, firstName: true, lastName: true } },
          tags: true,
        },
        orderBy: { [sortBy]: sortOrder },
        skip,
        take: limit,
      }),
      prisma.lead.count({ where }),
    ]);

    return successResponse(leads, undefined, {
      page, limit, total, totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    return errorResponse('Failed to fetch leads', 500);
  }
});

export const POST = withAuth(async (req) => {
  try {
    const body = await req.json();
    const validated = leadSchema.safeParse(body);

    if (!validated.success) {
      return errorResponse(validated.error.errors[0].message);
    }

    const lead = await prisma.lead.create({
      data: {
        ...validated.data,
        nextFollowUpDate: validated.data.nextFollowUpDate ? new Date(validated.data.nextFollowUpDate) : null,
        assignedToId: req.user?.userId,
      },
      include: {
        assignedTo: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    return successResponse(lead, 'Lead created successfully');
  } catch (error) {
    return errorResponse('Failed to create lead', 500);
  }
});
