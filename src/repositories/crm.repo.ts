import pool from '@/lib/db';
import type { CreateCustomerDTO, Customer, UpdateCustomerDTO } from '@/types';

export const crmRepo = {
  async findAllCustomers(
    page: number,
    limit: number,
    search?: string,
    status?: string,
    type?: string
  ): Promise<{ customers: Customer[]; total: number }> {
    let whereClause = 'WHERE 1=1';
    const params: unknown[] = [];
    let paramCount = 0;

    if (search) {
      paramCount++;
      whereClause += ` AND (name ILIKE $${paramCount} OR business_name ILIKE $${paramCount} OR email ILIKE $${paramCount} OR mobile ILIKE $${paramCount})`;
      params.push(`%${search}%`);
    }

    if (status) {
      paramCount++;
      whereClause += ` AND status = $${paramCount}`;
      params.push(status);
    }

    if (type) {
      paramCount++;
      whereClause += ` AND type = $${paramCount}`;
      params.push(type);
    }

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM customers ${whereClause}`,
      params
    );
    const total = parseInt(countResult.rows[0].count, 10);

    const offset = (page - 1) * limit;
    paramCount++;
    const limitParam = paramCount;
    paramCount++;
    const offsetParam = paramCount;

    const dataResult = await pool.query(
      `SELECT * FROM customers ${whereClause} ORDER BY created_at DESC LIMIT $${limitParam} OFFSET $${offsetParam}`,
      [...params, limit, offset]
    );

    return { customers: dataResult.rows, total };
  },

  async findCustomerById(id: number): Promise<Customer | null> {
    const result = await pool.query('SELECT * FROM customers WHERE id = $1', [id]);
    return result.rows[0] || null;
  },

  async createCustomer(data: CreateCustomerDTO): Promise<Customer> {
    const result = await pool.query(
      `INSERT INTO customers (name, mobile, email, business_name, gst_no, type, address, status, follow_up_date, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [
        data.name,
        data.mobile || null,
        data.email || null,
        data.business_name || null,
        data.gst_no || null,
        data.type,
        data.address || null,
        data.status || 'Lead',
        data.follow_up_date || null,
        data.notes || null,
      ]
    );
    return result.rows[0];
  },

  async updateCustomer(id: number, data: UpdateCustomerDTO): Promise<Customer | null> {
    const fields: string[] = [];
    const values: unknown[] = [];
    let paramCount = 0;

    const allowedFields: Array<keyof UpdateCustomerDTO> = [
      'name',
      'mobile',
      'email',
      'business_name',
      'gst_no',
      'type',
      'address',
      'status',
      'follow_up_date',
      'notes',
    ];

    for (const field of allowedFields) {
      if (data[field] !== undefined) {
        paramCount++;
        fields.push(`${field} = $${paramCount}`);
        values.push(data[field] === '' ? null : data[field]);
      }
    }

    if (fields.length === 0) {
      return null;
    }

    paramCount++;
    values.push(id);

    const result = await pool.query(
      `UPDATE customers SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );

    return result.rows[0] || null;
  },

  async updateNotes(id: number, notes: string): Promise<Customer> {
    const result = await pool.query(
      'UPDATE customers SET notes = $1 WHERE id = $2 RETURNING *',
      [notes, id]
    );
    return result.rows[0];
  },
};
