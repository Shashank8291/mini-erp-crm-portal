import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.string().default('development'),
  DATABASE_URL: z.string().optional(),
  DB_HOST: z.string().default('localhost'),
  DB_PORT: z.coerce.number().int().positive().default(5432),
  DB_NAME: z.string().default('mini_erp_crm'),
  DB_USER: z.string().default('postgres'),
  DB_PASSWORD: z.string().default(''),
  JWT_SECRET: z.string().min(1).default('fallback_secret_change_me'),
  JWT_EXPIRES_IN: z.string().default('24h'),
});

const parsed = envSchema.safeParse(process.env);

export const env = parsed.success
  ? parsed.data
  : {
      NODE_ENV: process.env.NODE_ENV || 'development',
      DATABASE_URL: process.env.DATABASE_URL,
      DB_HOST: process.env.DB_HOST || 'localhost',
      DB_PORT: parseInt(process.env.DB_PORT || '5432', 10),
      DB_NAME: process.env.DB_NAME || 'mini_erp_crm',
      DB_USER: process.env.DB_USER || 'postgres',
      DB_PASSWORD: process.env.DB_PASSWORD || '',
      JWT_SECRET: process.env.JWT_SECRET || 'fallback_secret_change_me',
      JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '24h',
    };
