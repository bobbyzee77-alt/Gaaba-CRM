import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/middleware';
import { quotationSchema } from '@/lib/validation';
import { successResponse, errorResponse, getPaginationParams, getSearchParams } from '@/lib/api-utils';

export const GET = withAuth(async (req) => {
  try {
    const { searchParams } = new URL(req.url);
    const { page, limit, skip } = getPaginationParams(searchParams);
    const { search, status } = getSearchParams(searchParams);

    const where: any = {};
    if (search) {
      where.OR = [
        { quotationNumber: { contains: search, mode: 'insensitive' } },
        { customer: { companyName: { contains: search, mode: 'insensitive' } } },
      ];
    }
    if (status) where.status = status;

    const [quotations, total] = await Promise.all([
      prisma.quotation.findMany({
        where,
        include: {
          customer: { select: { id: true, companyName: true, contactPerson: true } },
          items: { include: { product: { select: { id: true, name: true, sku: true } } } },
          createdBy: { select: { id: true, firstName: true, lastName: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.quotation.count({ where }),
    ]);

    return successResponse(quotations, undefined, {
      page, limit, total, totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    return errorResponse('Failed to fetch quotations', 500);
  }
});

export const POST = withAuth(async (req) => {
  try {
    const body = await req.json();
    const validated = quotationSchema.safeParse(body);

    if (!validated.success) {
      return errorResponse(validated.error.errors[0].message);
    }

    const { customerId, items, shippingCost, discount, currency, notes, terms, validUntil } = validated.data;

    const subtotal = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    const taxAmount = subtotal * 0.18;
    const total = subtotal + taxAmount + (shippingCost || 0) - (discount || 0);

    const quotation = await prisma.quotation.create({
      data: {
        quotationNumber: `QT-${Date.now().toString(36).toUpperCase()}`,
        customerId,
        subtotal,
        taxAmount,
        shippingCost: shippingCost || 0,
        discount: discount || 0,
        total,
        currency,
        notes,
        terms,
        validUntil: new Date(validUntil),
        status: 'DRAFT',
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
            notes: item.notes,
          })),
        },
      },
      include: {
        customer: { select: { id: true, companyName: true, contactPerson: true } },
        items: { include: { product: { select: { id: true, name: true, sku: true } } } },
      },
    });

    return successResponse(quotation, 'Quotation created successfully');
  } catch (error) {
    return errorResponse('Failed to create quotation', 500);
  }
});
