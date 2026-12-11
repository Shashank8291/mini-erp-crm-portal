export interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  unit_price: number;
  current_stock: number;
  min_stock_alert: number;
  location: string;
  created_at: string;
}

export interface CreateProductDTO {
  name: string;
  sku: string;
  category?: string;
  unit_price: number;
  current_stock?: number;
  min_stock_alert?: number;
  location?: string;
}

export type UpdateProductDTO = Partial<Omit<CreateProductDTO, 'current_stock'>>;

export interface StockMovement {
  id: number;
  product_id: number;
  quantity_changed: number;
  movement_type: 'IN' | 'OUT';
  reason: string;
  created_by: number;
  created_by_name: string;
  product_name?: string;
  product_sku?: string;
  sku?: string;
  created_at: string;
}

export type OrderStatus = 'Draft' | 'Confirmed' | 'Cancelled';

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name_snapshot: string;
  product_price_snapshot: number;
  quantity: number;
}

export interface Order {
  id: number;
  order_number: string;
  customer_id: number;
  customer_name: string;
  customer_business?: string;
  business_name?: string;
  customer_mobile?: string;
  customer_email?: string;
  customer_address?: string;
  customer_gst?: string;
  status: OrderStatus;
  total_quantity: number;
  total_amount?: number;
  created_by?: number;
  created_by_name: string;
  created_at: string;
  items?: OrderItem[];
}

export interface DashboardStats {
  customers: { total: number; active: number; leads: number };
  products: { total: number; lowStock: number };
  orders: { total: number; drafts: number; confirmed: number };
  recentOrders: Order[];
}
