import { resolve } from 'path';
import { readFileSync } from 'fs';
import postgres from 'postgres';

/**
 * Execute seed.sql to populate the database with test data
 */
async function seed() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    console.error('✗ DATABASE_URL environment variable is required');
    process.exit(1);
  }

  const seedPath = resolve(process.cwd(), 'db/main/seed.sql');
  const sql = postgres(databaseUrl);

  try {
    const seedSql = readFileSync(seedPath, 'utf-8');

    // Execute the seed SQL
    await sql.unsafe(seedSql);
    console.log('✓ Database seeded successfully');
  } catch (error) {
    console.error('✗ Failed to seed database');
    if (error instanceof Error) {
      console.error(`  Error: ${error.message}`);
    }
    throw error;
  } finally {
    await sql.end();
  }
}

seed();
