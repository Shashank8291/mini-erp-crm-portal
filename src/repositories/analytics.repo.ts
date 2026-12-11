import pool from '@/lib/db';
import type { DashboardStats } from '@/types';

export const analyticsRepo = {
  async getDashboardStats(): Promise<DashboardStats> {
    const [customers, products, orders, lowStock, recentOrders] = await Promise.all([
      pool.query(
        `SELECT COUNT(*) as total,
                COALESCE(SUM(CASE WHEN status = 'Active' THEN 1 ELSE 0 END), 0) as active,
                COALESCE(SUM(CASE WHEN status = 'Lead' THEN 1 ELSE 0 END), 0) as leads
         FROM customers`
      ),
      pool.query('SELECT COUNT(*) as total FROM products'),
      pool.query(
        `SELECT COUNT(*) as total,
                COALESCE(SUM(CASE WHEN status = 'Draft' THEN 1 ELSE 0 END), 0) as drafts,
                COALESCE(SUM(CASE WHEN status = 'Confirmed' THEN 1 ELSE 0 END), 0) as confirmed
         FROM orders`
      ),
      pool.query(
        'SELECT COUNT(*) as total FROM products WHERE current_stock <= min_stock_alert'
      ),
      pool.query(
        `SELECT o.*, cu.name as customer_name
         FROM orders o
         LEFT JOIN customers cu ON o.customer_id = cu.id
         ORDER BY o.created_at DESC
         LIMIT 5`
      ),
    ]);

    return {
      customers: {
        total: parseInt(customers.rows[0]?.total || '0', 10),
        active: parseInt(customers.rows[0]?.active || '0', 10),
        leads: parseInt(customers.rows[0]?.leads || '0', 10),
      },
      products: {
        total: parseInt(products.rows[0]?.total || '0', 10),
        lowStock: parseInt(lowStock.rows[0]?.total || '0', 10),
      },
      orders: {
        total: parseInt(orders.rows[0]?.total || '0', 10),
        drafts: parseInt(orders.rows[0]?.drafts || '0', 10),
        confirmed: parseInt(orders.rows[0]?.confirmed || '0', 10),
      },
      recentOrders: recentOrders.rows,
    };
  },
};
