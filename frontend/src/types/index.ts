export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  avatar?: string;
  isActive: boolean;
  lastLoginAt?: string;
}

export interface Lead {
  id: string;
  companyName: string;
  contactPerson: string;
  country: string;
  city?: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  website?: string;
  instagram?: string;
  facebook?: string;
  businessType: string;
  leadSource: string;
  interestedProducts: string[];
  notes?: string;
  priority: string;
  status: string;
  nextFollowUpDate?: string;
  assignedTo?: User;
  tags?: Tag[];
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  website?: string;
  businessType: string;
  billingAddress?: Address;
  shippingAddress?: Address;
  taxId?: string;
  assignedTo?: User;
  createdAt: string;
}

export interface Address {
  street: string;
  city: string;
  state?: string;
  zipCode?: string;
  country: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  description?: string;
  category: string;
  images: string[];
  moq: number;
  material?: string;
  sizes: string[];
  colors: string[];
  basePrice: number;
  productionTime: number;
  isActive: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: Customer;
  status: string;
  total: number;
  currency: string;
  items: OrderItem[];
  createdAt: string;
}

export interface OrderItem {
  id: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  size?: string;
  color?: string;
}

export interface Quotation {
  id: string;
  quotationNumber: string;
  customer: Customer;
  subtotal: number;
  total: number;
  currency: string;
  status: string;
  validUntil: string;
  items: QuotationItem[];
  createdAt: string;
}

export interface QuotationItem {
  id: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export interface DashboardStats {
  totalLeads: number;
  activeCustomers: number;
  monthlySales: number;
  pendingQuotations: number;
  pendingOrders: number;
  productionActive: number;
  recentActivities: Activity[];
  followUpsDue: Lead[];
}

export interface Activity {
  id: string;
  type: string;
  description: string;
  createdAt: string;
  user?: User;
}
