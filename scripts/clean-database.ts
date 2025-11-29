import postgres from 'postgres';

/**
 * Drop all tables from PostgreSQL database
 */
async function cleanDatabase() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    console.error('✗ DATABASE_URL environment variable is required');
    process.exit(1);
  }

  const sql = postgres(databaseUrl);

  try {
    console.log('Dropping all tables...');

    // Drop tables in order (respecting foreign key constraints)
    await sql`DROP TABLE IF EXISTS session CASCADE`;
    await sql`DROP TABLE IF EXISTS account CASCADE`;
    await sql`DROP TABLE IF EXISTS verification CASCADE`;
    await sql`DROP TABLE IF EXISTS "user" CASCADE`;
    await sql`DROP TABLE IF EXISTS __drizzle_migrations CASCADE`;

    console.log('✓ All tables dropped successfully');
  } catch (error) {
    console.error('✗ Failed to clean database');
    if (error instanceof Error) {
      console.error(`  Error: ${error.message}`);
    }
    throw error;
  } finally {
    await sql.end();
  }
}

cleanDatabase();
