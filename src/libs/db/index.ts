import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

let db: ReturnType<typeof drizzle> | null = null;
let client: ReturnType<typeof postgres> | null = null;

export function getDb() {
  if (!db) {
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      throw new Error('DATABASE_URL environment variable is required');
    }
    client = postgres(databaseUrl);
    db = drizzle(client, { schema });
  }
  return db;
}

export function closeDb() {
  if (client) {
    client.end();
    client = null;
    db = null;
  }
}

export { schema };
