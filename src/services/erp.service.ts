import { AppError } from '@/lib/response';
import { erpRepo } from '@/repositories/erp.repo';
import type {
  CreateProductDTO,
  OrderStatus,
  UpdateProductDTO,
} from '@/types';

export const erpService = {
  // Products
  async getAllProducts(
    page: number,
    limit: number,
    search?: string,
    category?: string,
    lowStock?: boolean
  ) {
    return erpRepo.findAllProducts(page, limit, search, category, lowStock);
  },

  async getProductById(id: number) {
    const product = await erpRepo.findProductById(id);
    if (!product) {
      throw new AppError('Product not found', 404);
    }
    return product;
  },

  async createProduct(data: CreateProductDTO) {
    const existing = await erpRepo.findProductBySku(data.sku);
    if (existing) {
      throw new AppError(`Product with SKU '${data.sku}' already exists`, 409);
    }
    return erpRepo.createProduct(data);
  },

  async updateProduct(id: number, data: UpdateProductDTO) {
    await this.getProductById(id);

    if (data.sku) {
      const existing = await erpRepo.findProductBySku(data.sku, id);
      if (existing) {
        throw new AppError(`Product with SKU '${data.sku}' already exists`, 409);
      }
    }

    const updated = await erpRepo.updateProduct(id, data);
    if (!updated) {
      throw new AppError('No fields to update', 400);
    }
    return updated;
  },

  async getProductStockMovements(productId: number, page: number, limit: number) {
    await this.getProductById(productId);
    return erpRepo.findProductStockMovements(productId, page, limit);
  },

  // Stock Movements
  async createStockMovement(data: {
    product_id: number;
    quantity: number;
    movement_type: 'IN' | 'OUT';
    reason: string;
    created_by: number;
  }) {
    return erpRepo.createStockMovementTx(data);
  },

  async getAllStockMovements(page: number, limit: number) {
    return erpRepo.findAllStockMovements(page, limit);
  },

  // Orders
  async getAllOrders(
    page: number,
    limit: number,
    status?: string,
    search?: string
  ) {
    return erpRepo.findAllOrders(page, limit, status, search);
  },

  async getOrderById(id: number) {
    const order = await erpRepo.findOrderById(id);
    if (!order) {
      throw new AppError('Order not found', 404);
    }
    return order;
  },

  async createOrder(data: {
    customer_id: number;
    status: 'Draft' | 'Confirmed';
    items: Array<{ product_id: number; quantity: number }>;
    created_by: number;
  }) {
    return erpRepo.createOrderTx(data);
  },

  async updateOrderStatus(id: number, newStatus: OrderStatus, userId: number) {
    return erpRepo.updateOrderStatusTx(id, newStatus, userId);
  },
};
