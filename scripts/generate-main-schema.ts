import { resolve } from 'path';
import { writeFileSync } from 'fs';
import postgres from 'postgres';

/**
 * Generate db/main/schema.sql from current database schema
 */
async function generateMainSchema() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    console.error('✗ DATABASE_URL environment variable is required');
    process.exit(1);
  }

  const schemaPath = resolve(process.cwd(), 'db/main/schema.sql');
  const sql = postgres(databaseUrl);

  try {
    // Get all tables from public schema
    const tables = await sql<Array<{ tablename: string }>>`
      SELECT tablename 
      FROM pg_tables 
      WHERE schemaname = 'public' 
      ORDER BY tablename
    `;

    let schemaContent = '-- Auto-generated schema documentation\n';
    schemaContent += `-- Generated at: ${new Date().toISOString()}\n\n`;

    for (const { tablename } of tables) {
      // Get table definition
      const columns = await sql<
        Array<{
          column_name: string;
          data_type: string;
          is_nullable: string;
          column_default: string | null;
        }>
      >`
        SELECT column_name, data_type, is_nullable, column_default
        FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = ${tablename}
        ORDER BY ordinal_position
      `;

      schemaContent += `-- Table: ${tablename}\n`;
      schemaContent += `CREATE TABLE ${tablename} (\n`;

      const columnDefs = columns.map(col => {
        let def = `  ${col.column_name} ${col.data_type}`;
        if (col.is_nullable === 'NO') def += ' NOT NULL';
        if (col.column_default) def += ` DEFAULT ${col.column_default}`;
        return def;
      });

      schemaContent += columnDefs.join(',\n');
      schemaContent += '\n);\n\n';
    }

    // Get indexes
    const indexes = await sql<Array<{ indexname: string; indexdef: string }>>`
      SELECT indexname, indexdef
      FROM pg_indexes
      WHERE schemaname = 'public'
      ORDER BY indexname
    `;

    if (indexes.length > 0) {
      schemaContent += '-- Indexes\n';
      for (const { indexname, indexdef } of indexes) {
        schemaContent += `-- Index: ${indexname}\n`;
        schemaContent += `${indexdef};\n\n`;
      }
    }

    writeFileSync(schemaPath, schemaContent, 'utf-8');
    console.log(`✓ Generated schema documentation: db/main/schema.sql`);
    console.log(`  Tables: ${tables.length}`);
    console.log(`  Indexes: ${indexes.length}`);
  } catch (error) {
    console.error('✗ Failed to generate schema');
    if (error instanceof Error) {
      console.error(`  Error: ${error.message}`);
    }
    throw error;
  } finally {
    await sql.end();
  }
}

generateMainSchema();
