import { resolve } from 'path';
import { readdirSync, readFileSync } from 'fs';
import postgres from 'postgres';

/**
 * Apply all migrations to PostgreSQL database
 */
async function migratePostgres() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    console.error('✗ DATABASE_URL environment variable is required for PostgreSQL migrations');
    process.exit(1);
  }

  const migrationsDir = resolve(process.cwd(), 'drizzle');
  const sql = postgres(databaseUrl);

  try {
    // Get all .sql migration files sorted by name (which includes timestamp)
    const files = readdirSync(migrationsDir)
      .filter(file => file.endsWith('.sql'))
      .sort();

    console.log(`Found ${files.length} migration file(s)`);

    for (const file of files) {
      const filePath = resolve(migrationsDir, file);
      const migrationSql = readFileSync(filePath, 'utf-8');

      try {
        // Execute the migration SQL
        await sql.unsafe(migrationSql);
        console.log(`✓ Applied migration: ${file}`);
      } catch (error) {
        console.error(`✗ Failed to apply migration: ${file}`);
        if (error instanceof Error) {
          console.error(`  Error: ${error.message}`);
        }
        throw error;
      }
    }

    console.log('✓ All migrations applied successfully');
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  } finally {
    await sql.end();
  }
}

migratePostgres();
