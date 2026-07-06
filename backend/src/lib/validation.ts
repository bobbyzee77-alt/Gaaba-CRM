import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  role: z.enum(['SUPER_ADMIN', 'ADMIN', 'SALES_MANAGER', 'SALES_REP', 'PRODUCTION_MANAGER', 'FACTORY_STAFF', 'SHIPPING_STAFF', 'CUSTOMER_SUPPORT']),
});

export const leadSchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  contactPerson: z.string().min(2, 'Contact person is required'),
  country: z.string().min(2, 'Country is required'),
  city: z.string().optional(),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  website: z.string().url().optional().or(z.literal('')),
  instagram: z.string().optional(),
  facebook: z.string().optional(),
  businessType: z.enum(['GYM', 'BOXING_CLUB', 'MMA_CLUB', 'RETAILER', 'DISTRIBUTOR', 'WHOLESALE_BUYER', 'INDIVIDUAL', 'OTHER']),
  leadSource: z.enum(['WEBSITE', 'INSTAGRAM', 'FACEBOOK', 'WHATSAPP', 'EMAIL', 'REFERRAL', 'TRADE_SHOW', 'COLD_CALL', 'GOOGLE_ADS', 'OTHER']),
  interestedProducts: z.array(z.string()).default([]),
  notes: z.string().optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).default('MEDIUM'),
  status: z.enum(['NEW', 'CONTACTED', 'QUALIFIED', 'NEGOTIATION', 'SAMPLE_SENT', 'QUOTATION_SENT', 'WON', 'LOST']).default('NEW'),
  nextFollowUpDate: z.string().datetime().optional().or(z.literal('')),
});

export const customerSchema = z.object({
  companyName: z.string().min(2),
  contactPerson: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  website: z.string().url().optional().or(z.literal('')),
  instagram: z.string().optional(),
  facebook: z.string().optional(),
  businessType: z.enum(['GYM', 'BOXING_CLUB', 'MMA_CLUB', 'RETAILER', 'DISTRIBUTOR', 'WHOLESALE_BUYER', 'INDIVIDUAL', 'OTHER']),
  billingAddress: z.object({
    street: z.string(),
    city: z.string(),
    state: z.string().optional(),
    zipCode: z.string().optional(),
    country: z.string(),
  }).optional(),
  shippingAddress: z.object({
    street: z.string(),
    city: z.string(),
    state: z.string().optional(),
    zipCode: z.string().optional(),
    country: z.string(),
  }).optional(),
  taxId: z.string().optional(),
  taxRate: z.number().optional(),
});

export const productSchema = z.object({
  name: z.string().min(2),
  sku: z.string().min(2),
  description: z.string().optional(),
  category: z.string().min(1),
  moq: z.number().min(1).default(1),
  material: z.string().optional(),
  sizes: z.array(z.string()).default([]),
  colors: z.array(z.string()).default([]),
  customizationOptions: z.record(z.any()).optional(),
  basePrice: z.number().min(0),
  productionTime: z.number().min(1).default(7),
});

export const quotationSchema = z.object({
  customerId: z.string().cuid(),
  items: z.array(z.object({
    productId: z.string().cuid(),
    quantity: z.number().min(1),
    unitPrice: z.number().min(0),
    size: z.string().optional(),
    color: z.string().optional(),
    customization: z.record(z.any()).optional(),
    notes: z.string().optional(),
  })).min(1),
  shippingCost: z.number().min(0).optional(),
  discount: z.number().min(0).optional(),
  currency: z.string().default('USD'),
  notes: z.string().optional(),
  terms: z.string().optional(),
  validUntil: z.string().datetime(),
});

export const orderSchema = z.object({
  customerId: z.string().cuid(),
  items: z.array(z.object({
    productId: z.string().cuid(),
    quantity: z.number().min(1),
    unitPrice: z.number().min(0),
    size: z.string().optional(),
    color: z.string().optional(),
    customization: z.record(z.any()).optional(),
  })).min(1),
  shippingCost: z.number().min(0).optional(),
  discount: z.number().min(0).optional(),
  currency: z.string().default('USD'),
});
