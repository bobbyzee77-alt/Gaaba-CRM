import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/middleware';
import { orderSchema } from '@/lib/validation';
import { successResponse, errorResponse, getPaginationParams, getSearchParams } from '@/lib/api-utils';

export const GET = withAuth(async (req) => {
  try {
    const { searchParams } = new URL(req.url);
    const { page, limit, skip } = getPaginationParams(searchParams);
    const { search, status } = getSearchParams(searchParams);

    const where: any = {};
    if (search) {
      where.OR = [
        { orderNumber: { contains: search, mode: 'insensitive' } },
        { customer: { companyName: { contains: search, mode: 'insensitive' } } },
      ];
    }
    if (status) where.status = status;

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: {
          customer: { select: { id: true, companyName: true, contactPerson: true } },
          items: { include: { product: { select: { id: true, name: true, sku: true } } } },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.order.count({ where }),
    ]);

    return successResponse(orders, undefined, {
      page, limit, total, totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    return errorResponse('Failed to fetch orders', 500);
  }
});

export const POST = withAuth(async (req) => {
  try {
    const body = await req.json();
    const validated = orderSchema.safeParse(body);

    if (!validated.success) {
      return errorResponse(validated.error.errors[0].message);
    }

    const { customerId, items, shippingCost, discount, currency } = validated.data;

    const subtotal = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    const taxAmount = subtotal * 0.18;
    const total = subtotal + taxAmount + (shippingCost || 0) - (discount || 0);

    const order = await prisma.order.create({
      data: {
        orderNumber: `ORD-${Date.now().toString(36).toUpperCase()}`,
        customerId,
        subtotal,
        taxAmount,
        shippingCost: shippingCost || 0,
        discount: discount || 0,
        total,
        currency,
        status: 'NEW',
        createdById: req.user?.userId,
        items: {
          create: items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.unitPrice * item.quantity,
            size: item.size,
            color: item.color,
            customization: item.customization,
          })),
        },
      },
      include: {
        customer: { select: { id: true, companyName: true, contactPerson: true } },
        items: { include: { product: { select: { id: true, name: true, sku: true } } } },
      },
    });

    return successResponse(order, 'Order created successfully');
  } catch (error) {
    return errorResponse('Failed to create order', 500);
  }
});
