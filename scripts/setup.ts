import { spawnSync } from 'child_process';

/**
 * Colors for console output
 */
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
};

/**
 * Print colored message
 */
function print(color: string, message: string) {
  console.log(`${color}${message}${colors.reset}`);
}

/**
 * Run a script and handle errors
 */
function runScript(name: string, scriptPath: string): boolean {
  print(colors.cyan, `\n▶ ${name}...`);

  const result = spawnSync('bun', ['run', scriptPath], {
    cwd: process.cwd(),
    stdio: 'inherit',
    encoding: 'utf-8',
  });

  if (result.error || result.status !== 0) {
    print(colors.red, `✗ ${name} failed`);
    return false;
  }

  return true;
}

/**
 * Main setup orchestration
 */
async function setup() {
  print(colors.bright + colors.cyan, '\n╔════════════════════════════════════════╗');
  print(colors.bright + colors.cyan, '║   pos-prime-web Development Setup     ║');
  print(colors.bright + colors.cyan, '╚════════════════════════════════════════╝\n');

  // Check for DATABASE_URL
  if (!process.env.DATABASE_URL) {
    print(colors.yellow, '⚠ Warning: DATABASE_URL is not set in .env');
    print(colors.yellow, '  PostgreSQL is required for this project.');
    print(colors.reset, '\nPlease set up PostgreSQL first:');
    print(colors.reset, '  1. Install PostgreSQL (Docker, Homebrew, or native)');
    print(colors.reset, '  2. Create database: pos_prime_dev');
    print(
      colors.reset,
      '  3. Add to .env: DATABASE_URL=postgresql://postgres:postgres@localhost:5432/pos_prime_dev\n'
    );
  }

  const steps = [
    { name: 'Environment Configuration', script: 'scripts/setup-env.ts' },
    { name: 'Clean Database', script: 'scripts/clean-database.ts' },
    { name: 'Apply Migrations', script: 'scripts/migrate.ts' },
    { name: 'Seed Database', script: 'scripts/seed.ts' },
    { name: 'Generate Schema Documentation', script: 'scripts/generate-main-schema.ts' },
  ];

  for (const step of steps) {
    const success = runScript(step.name, step.script);
    if (!success) {
      print(colors.red, '\n✗ Setup failed. Please fix the errors and try again.\n');
      process.exit(1);
    }
  }

  print(colors.green, '\n╔════════════════════════════════════════╗');
  print(colors.green, '║   ✓ Setup completed successfully!     ║');
  print(colors.green, '╚════════════════════════════════════════╝\n');

  print(colors.yellow, 'Next steps:');
  print(colors.reset, '  1. Run: bun run dev');
  print(colors.reset, '  2. Open: http://localhost:3000');
  print(colors.reset, '  3. Run Drizzle Studio: bun run dev:studio');
  print(colors.reset, '     (Opens at https://local.drizzle.studio)\n');

  print(colors.yellow, 'Note: Safari/Brave users need mkcert for Drizzle Studio:');
  print(colors.reset, '  brew install mkcert && mkcert -install\n');
}

setup();
