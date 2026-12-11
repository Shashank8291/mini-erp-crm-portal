import { z } from 'zod';

// Auth validators
export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
});

export const updateProfileSchema = z
  .object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email format'),
    mobile: z.string().optional().nullable(),
    currentPassword: z.string().optional().nullable(),
    newPassword: z.string().optional().nullable(),
  })
  .refine(
    (data) => {
      if (data.newPassword && !data.currentPassword) {
        return false;
      }
      return true;
    },
    {
      message: 'Current password is required to set a new password',
      path: ['currentPassword'],
    }
  );

// Customer (CRM) validators
export const createCustomerSchema = z.object({
  name: z.string().min(1, 'Customer name is required').max(150),
  mobile: z.string().max(20).optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  business_name: z.string().max(200).optional(),
  gst_no: z.string().max(20).optional().nullable(),
  type: z.enum(['Retail', 'Wholesale', 'Distributor'], {
    errorMap: () => ({ message: 'Type must be Retail, Wholesale, or Distributor' }),
  }),
  address: z.string().optional(),
  status: z.enum(['Lead', 'Active', 'Inactive']).default('Lead'),
  follow_up_date: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
});

export const updateCustomerSchema = createCustomerSchema.partial();

export const addNoteSchema = z.object({
  note: z.string().min(1, 'Note content is required'),
});

// Product (ERP) validators
export const createProductSchema = z.object({
  name: z.string().min(1, 'Product name is required').max(200),
  sku: z.string().min(1, 'SKU is required').max(50),
  category: z.string().max(100).optional(),
  unit_price: z.number().min(0, 'Price cannot be negative'),
  current_stock: z.number().int().min(0).default(0),
  min_stock_alert: z.number().int().min(0).default(0),
  location: z.string().max(100).optional(),
});

export const updateProductSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  sku: z.string().min(1).max(50).optional(),
  category: z.string().max(100).optional(),
  unit_price: z.number().min(0).optional(),
  min_stock_alert: z.number().int().min(0).optional(),
  location: z.string().max(100).optional(),
});

// Stock Movement validators
export const stockMovementSchema = z.object({
  product_id: z.number().int().positive('Product ID is required'),
  quantity: z.number().int().positive('Quantity must be positive'),
  movement_type: z.enum(['IN', 'OUT'], {
    errorMap: () => ({ message: 'Movement type must be IN or OUT' }),
  }),
  reason: z.string().min(1, 'Reason is required'),
});

// Order validators
const orderItemSchema = z.object({
  product_id: z.number().int().positive('Product ID is required'),
  quantity: z.number().int().positive('Quantity must be positive'),
});

export const createOrderSchema = z.object({
  customer_id: z.number().int().positive('Customer ID is required'),
  status: z.enum(['Draft', 'Confirmed']).default('Draft'),
  items: z.array(orderItemSchema).min(1, 'At least one item is required'),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(['Draft', 'Confirmed', 'Cancelled'], {
    errorMap: () => ({ message: 'Status must be Draft, Confirmed, or Cancelled' }),
  }),
});
