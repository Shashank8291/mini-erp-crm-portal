import { Pool, type PoolClient, type QueryResult } from 'pg';
import { newDb } from 'pg-mem';
import { env } from './env';
import { seed } from './seed';

interface DbGlobalState {
  activePool: any;
  isInMemory: boolean;
  initPromise: Promise<void> | null;
}

const globalForDb = globalThis as unknown as {
  __erpDbState?: DbGlobalState;
};

function getDbState(): DbGlobalState {
  if (!globalForDb.__erpDbState) {
    const initialMemDb = newDb();
    const { Pool: InitialMemPool } = initialMemDb.adapters.createPg();
    globalForDb.__erpDbState = {
      activePool: new InitialMemPool(),
      isInMemory: true,
      initPromise: null,
    };
  }
  return globalForDb.__erpDbState;
}

function createPgPool(): Pool {
  if (env.DATABASE_URL) {
    return new Pool({
      connectionString: env.DATABASE_URL,
      connectionTimeoutMillis: 1500,
    });
  }
  return new Pool({
    host: env.DB_HOST,
    port: env.DB_PORT,
    database: env.DB_NAME,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    connectionTimeoutMillis: 1500,
  });
}

export async function initDatabase(): Promise<void> {
  const state = getDbState();
  if (!state.initPromise) {
    state.initPromise = (async () => {
      const isServerless = Boolean(
        process.env.NETLIFY ||
          process.env.LAMBDA_TASK_ROOT ||
          process.env.AWS_LAMBDA_FUNCTION_NAME ||
          process.env.VERCEL ||
          process.env.CONTEXT
      );
      const isLocalhostDb =
        !env.DATABASE_URL &&
        (!env.DB_HOST || env.DB_HOST === 'localhost' || env.DB_HOST === '127.0.0.1');

      if (isServerless && isLocalhostDb) {
        console.log('⚡ Serverless environment: initializing in-memory database (pg-mem)...');
        try {
          await seed(state.activePool);
        } catch (e) {
          console.error('Failed seeding in-memory db:', e);
        }
        return;
      }

      const pgPool = createPgPool();
      try {
        const client = await pgPool.connect();
        client.release();
        console.log('📦 Connected to PostgreSQL database');
        state.activePool = pgPool;
        state.isInMemory = false;
        await seed(state.activePool);
      } catch {
        console.warn('⚠️  PostgreSQL server not detected. Using in-memory database (pg-mem)...');
        await pgPool.end().catch(() => {});
        try {
          await seed(state.activePool);
        } catch (e) {
          console.error('Failed seeding in-memory db:', e);
        }
      }
    })();
  }
  return state.initPromise;
}

const pool = {
  query: async (text: string, params?: unknown[]): Promise<QueryResult<any>> => {
    await initDatabase();
    return getDbState().activePool.query(text, params);
  },
  connect: async (): Promise<PoolClient> => {
    await initDatabase();
    return getDbState().activePool.connect();
  },
};

export async function withTransaction<T>(
  fn: (client: PoolClient) => Promise<T>
): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

export default pool;
