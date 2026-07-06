import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/middleware';
import { productSchema } from '@/lib/validation';
import { successResponse, errorResponse, getPaginationParams, getSearchParams } from '@/lib/api-utils';

export const GET = withAuth(async (req) => {
  try {
    const { searchParams } = new URL(req.url);
    const { page, limit, skip } = getPaginationParams(searchParams);
    const { search } = getSearchParams(searchParams);

    const where: any = { isActive: true };
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { sku: { contains: search, mode: 'insensitive' } },
        { category: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.product.count({ where }),
    ]);

    return successResponse(products, undefined, {
      page, limit, total, totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    return errorResponse('Failed to fetch products', 500);
  }
});

export const POST = withAuth(async (req) => {
  try {
    const body = await req.json();
    const validated = productSchema.safeParse(body);

    if (!validated.success) {
      return errorResponse(validated.error.errors[0].message);
    }

    const product = await prisma.product.create({
      data: validated.data,
    });

    return successResponse(product, 'Product created successfully');
  } catch (error) {
    return errorResponse('Failed to create product', 500);
  }
});
