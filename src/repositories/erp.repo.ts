import pool, { withTransaction } from '@/lib/db';
import { generateOrderNumber } from '@/lib/orderNumber';
import { AppError } from '@/lib/response';
import type {
  CreateProductDTO,
  Order,
  OrderStatus,
  Product,
  StockMovement,
  UpdateProductDTO,
} from '@/types';

export const erpRepo = {
  // ---------------- PRODUCTS ----------------
  async findAllProducts(
    page: number,
    limit: number,
    search?: string,
    category?: string,
    lowStock?: boolean
  ): Promise<{ products: Product[]; total: number }> {
    let whereClause = 'WHERE 1=1';
    const params: unknown[] = [];
    let paramCount = 0;

    if (search) {
      paramCount++;
      whereClause += ` AND (name ILIKE $${paramCount} OR sku ILIKE $${paramCount} OR category ILIKE $${paramCount})`;
      params.push(`%${search}%`);
    }

    if (category) {
      paramCount++;
      whereClause += ` AND category = $${paramCount}`;
      params.push(category);
    }

    if (lowStock) {
      whereClause += ` AND current_stock <= min_stock_alert`;
    }

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM products ${whereClause}`,
      params
    );
    const total = parseInt(countResult.rows[0].count, 10);

    const offset = (page - 1) * limit;
    paramCount++;
    const limitParam = paramCount;
    paramCount++;
    const offsetParam = paramCount;

    const dataResult = await pool.query(
      `SELECT * FROM products ${whereClause} ORDER BY created_at DESC LIMIT $${limitParam} OFFSET $${offsetParam}`,
      [...params, limit, offset]
    );

    return { products: dataResult.rows, total };
  },

  async findProductById(id: number): Promise<Product | null> {
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
    return result.rows[0] || null;
  },

  async findProductBySku(sku: string, excludeId?: number): Promise<Product | null> {
    if (excludeId !== undefined) {
      const res = await pool.query('SELECT * FROM products WHERE sku = $1 AND id != $2', [
        sku,
        excludeId,
      ]);
      return res.rows[0] || null;
    }
    const res = await pool.query('SELECT * FROM products WHERE sku = $1', [sku]);
    return res.rows[0] || null;
  },

  async createProduct(data: CreateProductDTO): Promise<Product> {
    const result = await pool.query(
      `INSERT INTO products (name, sku, category, unit_price, current_stock, min_stock_alert, location)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        data.name,
        data.sku,
        data.category || null,
        data.unit_price,
        data.current_stock || 0,
        data.min_stock_alert || 0,
        data.location || null,
      ]
    );
    return result.rows[0];
  },

  async updateProduct(id: number, data: UpdateProductDTO): Promise<Product | null> {
    const fields: string[] = [];
    const values: unknown[] = [];
    let paramCount = 0;

    const allowedFields: Array<keyof UpdateProductDTO> = [
      'name',
      'sku',
      'category',
      'unit_price',
      'min_stock_alert',
      'location',
    ];

    for (const field of allowedFields) {
      if (data[field] !== undefined) {
        paramCount++;
        fields.push(`${field} = $${paramCount}`);
        values.push(data[field]);
      }
    }

    if (fields.length === 0) {
      return null;
    }

    paramCount++;
    values.push(id);

    const result = await pool.query(
      `UPDATE products SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );

    return result.rows[0] || null;
  },

  async findProductStockMovements(
    productId: number,
    page: number,
    limit: number
  ): Promise<{ movements: StockMovement[]; total: number }> {
    const countResult = await pool.query(
      'SELECT COUNT(*) FROM stock_movements WHERE product_id = $1',
      [productId]
    );
    const total = parseInt(countResult.rows[0].count, 10);

    const offset = (page - 1) * limit;
    const dataResult = await pool.query(
      `SELECT sm.*, u.name as created_by_name
       FROM stock_movements sm
       LEFT JOIN users u ON sm.created_by = u.id
       WHERE sm.product_id = $1
       ORDER BY sm.created_at DESC
       LIMIT $2 OFFSET $3`,
      [productId, limit, offset]
    );

    return { movements: dataResult.rows, total };
  },

  // ---------------- STOCK MOVEMENTS (ATOMIC TRANSACTION) ----------------
  async createStockMovementTx(data: {
    product_id: number;
    quantity: number;
    movement_type: 'IN' | 'OUT';
    reason: string;
    created_by: number;
  }) {
    return withTransaction(async (client) => {
      const productResult = await client.query(
        'SELECT id, name, current_stock FROM products WHERE id = $1 FOR UPDATE',
        [data.product_id]
      );

      if (productResult.rows.length === 0) {
        throw new AppError('Product not found', 404);
      }

      const product = productResult.rows[0];
      let newStock: number;

      if (data.movement_type === 'IN') {
        newStock = product.current_stock + data.quantity;
      } else {
        newStock = product.current_stock - data.quantity;
        if (newStock < 0) {
          throw new AppError(
            `Insufficient stock. Current stock: ${product.current_stock}, Requested: ${data.quantity}`,
            400
          );
        }
      }

      await client.query('UPDATE products SET current_stock = $1 WHERE id = $2', [
        newStock,
        data.product_id,
      ]);

      const movementResult = await client.query(
        `INSERT INTO stock_movements (product_id, quantity_changed, movement_type, reason, created_by)
         VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [data.product_id, data.quantity, data.movement_type, data.reason, data.created_by]
      );

      return {
        movement: movementResult.rows[0],
        product_name: product.name,
        previous_stock: product.current_stock,
        new_stock: newStock,
      };
    });
  },

  async findAllStockMovements(
    page: number,
    limit: number
  ): Promise<{ movements: StockMovement[]; total: number }> {
    const countResult = await pool.query('SELECT COUNT(*) FROM stock_movements');
    const total = parseInt(countResult.rows[0].count, 10);

    const offset = (page - 1) * limit;
    const dataResult = await pool.query(
      `SELECT sm.*, p.name as product_name, p.sku as product_sku, u.name as created_by_name
       FROM stock_movements sm
       LEFT JOIN products p ON sm.product_id = p.id
       LEFT JOIN users u ON sm.created_by = u.id
       ORDER BY sm.created_at DESC
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );

    return { movements: dataResult.rows, total };
  },

  // ---------------- ORDERS (ATOMIC TRANSACTION) ----------------
  async findAllOrders(
    page: number,
    limit: number,
    status?: string,
    search?: string
  ): Promise<{ orders: Order[]; total: number }> {
    let whereClause = 'WHERE 1=1';
    const params: unknown[] = [];
    let paramCount = 0;

    if (status) {
      paramCount++;
      whereClause += ` AND o.status = $${paramCount}`;
      params.push(status);
    }

    if (search) {
      paramCount++;
      whereClause += ` AND (o.order_number ILIKE $${paramCount} OR cu.name ILIKE $${paramCount} OR cu.business_name ILIKE $${paramCount})`;
      params.push(`%${search}%`);
    }

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM orders o LEFT JOIN customers cu ON o.customer_id = cu.id ${whereClause}`,
      params
    );
    const total = parseInt(countResult.rows[0].count, 10);

    const offset = (page - 1) * limit;
    paramCount++;
    const limitParam = paramCount;
    paramCount++;
    const offsetParam = paramCount;

    const dataResult = await pool.query(
      `SELECT o.*, cu.name as customer_name, cu.business_name as customer_business, u.name as created_by_name
       FROM orders o
       LEFT JOIN customers cu ON o.customer_id = cu.id
       LEFT JOIN users u ON o.created_by = u.id
       ${whereClause}
       ORDER BY o.created_at DESC
       LIMIT $${limitParam} OFFSET $${offsetParam}`,
      [...params, limit, offset]
    );

    return { orders: dataResult.rows, total };
  },

  async findOrderById(id: number): Promise<Order | null> {
    const orderResult = await pool.query(
      `SELECT o.*, cu.name as customer_name, cu.business_name as customer_business,
              cu.mobile as customer_mobile, cu.email as customer_email, cu.address as customer_address,
              cu.gst_no as customer_gst, u.name as created_by_name
       FROM orders o
       LEFT JOIN customers cu ON o.customer_id = cu.id
       LEFT JOIN users u ON o.created_by = u.id
       WHERE o.id = $1`,
      [id]
    );

    if (orderResult.rows.length === 0) {
      return null;
    }

    const order = orderResult.rows[0];
    const itemsResult = await pool.query(
      'SELECT * FROM order_items WHERE order_id = $1',
      [id]
    );

    return { ...order, items: itemsResult.rows };
  },

  async createOrderTx(data: {
    customer_id: number;
    status: 'Draft' | 'Confirmed';
    items: Array<{ product_id: number; quantity: number }>;
    created_by: number;
  }): Promise<Order> {
    const createdOrderId = await withTransaction(async (client) => {
      const customerResult = await client.query(
        'SELECT id FROM customers WHERE id = $1',
        [data.customer_id]
      );
      if (customerResult.rows.length === 0) {
        throw new AppError('Customer not found', 404);
      }

      const orderNumber = await generateOrderNumber(client);
      const totalQuantity = data.items.reduce((sum, item) => sum + item.quantity, 0);

      const itemsWithSnapshot: Array<{
        product_id: number;
        product_name_snapshot: string;
        product_price_snapshot: number;
        quantity: number;
        new_stock: number;
      }> = [];

      for (const item of data.items) {
        const productResult = await client.query(
          'SELECT id, name, unit_price, current_stock FROM products WHERE id = $1 FOR UPDATE',
          [item.product_id]
        );

        if (productResult.rows.length === 0) {
          throw new AppError(`Product with ID ${item.product_id} not found`, 404);
        }

        const product = productResult.rows[0];

        if (data.status === 'Confirmed' && product.current_stock < item.quantity) {
          throw new AppError(
            `Insufficient stock for "${product.name}". Available: ${product.current_stock}, Requested: ${item.quantity}`,
            400
          );
        }

        itemsWithSnapshot.push({
          product_id: item.product_id,
          product_name_snapshot: product.name,
          product_price_snapshot: Number(product.unit_price),
          quantity: item.quantity,
          new_stock: Number(product.current_stock) - Number(item.quantity),
        });
      }

      if (data.status === 'Confirmed') {
        for (const item of itemsWithSnapshot) {
          await client.query(
            'UPDATE products SET current_stock = $1 WHERE id = $2',
            [item.new_stock, item.product_id]
          );

          await client.query(
            `INSERT INTO stock_movements (product_id, quantity_changed, movement_type, reason, created_by)
             VALUES ($1, $2, 'OUT', $3, $4)`,
            [item.product_id, item.quantity, `Order ${orderNumber} confirmed`, data.created_by]
          );
        }
      }

      const orderResult = await client.query(
        `INSERT INTO orders (order_number, customer_id, status, total_quantity, created_by)
         VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [orderNumber, data.customer_id, data.status, totalQuantity, data.created_by]
      );

      const order = orderResult.rows[0];

      for (const item of itemsWithSnapshot) {
        await client.query(
          `INSERT INTO order_items (order_id, product_id, product_name_snapshot, product_price_snapshot, quantity)
           VALUES ($1, $2, $3, $4, $5)`,
          [
            order.id,
            item.product_id,
            item.product_name_snapshot,
            item.product_price_snapshot,
            item.quantity,
          ]
        );
      }

      return order.id as number;
    });

    const fullOrder = await this.findOrderById(createdOrderId);
    if (!fullOrder) {
      throw new AppError('Order not found after creation', 500);
    }
    return fullOrder;
  },

  async updateOrderStatusTx(
    id: number,
    newStatus: OrderStatus,
    userId: number
  ): Promise<Order> {
    await withTransaction(async (client) => {
      const orderResult = await client.query(
        'SELECT * FROM orders WHERE id = $1 FOR UPDATE',
        [id]
      );

      if (orderResult.rows.length === 0) {
        throw new AppError('Order not found', 404);
      }

      const order = orderResult.rows[0];

      if (order.status === 'Cancelled') {
        throw new AppError('Cannot update a cancelled order', 400);
      }

      if (order.status === 'Confirmed' && newStatus === 'Draft') {
        throw new AppError('Cannot revert a confirmed order to draft', 400);
      }

      // Confirming a Draft -> deduct stock and log OUT movement
      if (order.status === 'Draft' && newStatus === 'Confirmed') {
        const itemsResult = await client.query(
          'SELECT * FROM order_items WHERE order_id = $1',
          [id]
        );

        for (const item of itemsResult.rows) {
          const productResult = await client.query(
            'SELECT id, name, current_stock FROM products WHERE id = $1 FOR UPDATE',
            [item.product_id]
          );

          if (productResult.rows.length === 0) {
            throw new AppError(
              `Product with ID ${item.product_id} no longer exists`,
              404
            );
          }

          const product = productResult.rows[0];
          if (product.current_stock < item.quantity) {
            throw new AppError(
              `Insufficient stock for "${product.name}". Available: ${product.current_stock}, Requested: ${item.quantity}`,
              400
            );
          }

          const newStock = Number(product.current_stock) - Number(item.quantity);
          await client.query(
            'UPDATE products SET current_stock = $1 WHERE id = $2',
            [newStock, item.product_id]
          );

          await client.query(
            `INSERT INTO stock_movements (product_id, quantity_changed, movement_type, reason, created_by)
             VALUES ($1, $2, 'OUT', $3, $4)`,
            [
              item.product_id,
              item.quantity,
              `Order ${order.order_number} confirmed`,
              userId,
            ]
          );
        }
      }

      // Cancelling a Confirmed order -> restore stock and log IN movement
      if (order.status === 'Confirmed' && newStatus === 'Cancelled') {
        const itemsResult = await client.query(
          'SELECT * FROM order_items WHERE order_id = $1',
          [id]
        );

        for (const item of itemsResult.rows) {
          const productResult = await client.query(
            'SELECT id, current_stock FROM products WHERE id = $1 FOR UPDATE',
            [item.product_id]
          );

          if (productResult.rows.length > 0) {
            const restoredStock =
              Number(productResult.rows[0].current_stock) + Number(item.quantity);
            await client.query(
              'UPDATE products SET current_stock = $1 WHERE id = $2',
              [restoredStock, item.product_id]
            );
          }

          await client.query(
            `INSERT INTO stock_movements (product_id, quantity_changed, movement_type, reason, created_by)
             VALUES ($1, $2, 'IN', $3, $4)`,
            [
              item.product_id,
              item.quantity,
              `Order ${order.order_number} cancelled - stock restored`,
              userId,
            ]
          );
        }
      }

      await client.query('UPDATE orders SET status = $1 WHERE id = $2', [
        newStatus,
        id,
      ]);
    });

    const updatedOrder = await this.findOrderById(id);
    if (!updatedOrder) {
      throw new AppError('Order not found', 404);
    }
    return updatedOrder;
  },
};
