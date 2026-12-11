import pool from '@/lib/db';
import type { User } from '@/types';

interface UserRow extends User {
  password_hash: string;
}

export const userRepo = {
  async findByEmail(email: string): Promise<UserRow | null> {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
  },

  async findByIdPublic(id: number): Promise<User | null> {
    const result = await pool.query(
      'SELECT id, name, email, mobile, role, created_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  },

  async findByIdWithHash(id: number): Promise<UserRow | null> {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    return result.rows[0] || null;
  },

  async emailExistsForOtherUser(email: string, excludeUserId: number): Promise<boolean> {
    const result = await pool.query(
      'SELECT id FROM users WHERE email = $1 AND id != $2',
      [email, excludeUserId]
    );
    return result.rows.length > 0;
  },

  async updateProfile(
    userId: number,
    data: { name: string; email: string; mobile: string | null; passwordHash: string }
  ): Promise<User> {
    const result = await pool.query(
      `UPDATE users
       SET name = $1, email = $2, mobile = $3, password_hash = $4
       WHERE id = $5
       RETURNING id, name, email, mobile, role, created_at`,
      [data.name, data.email, data.mobile, data.passwordHash, userId]
    );
    return result.rows[0];
  },
};
