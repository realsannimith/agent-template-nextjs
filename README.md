# agent-template-nextjs

**A minimal template stack for building agentic workflow projects**

A clean, production-ready Next.js 16 template designed specifically for **AI agent applications**. Built with Bun runtime, PostgreSQL database, Drizzle ORM, and Better Auth—this template provides the foundational setup you need to quickly bootstrap agentic workflow projects with modern web technologies.

## 🤖 Why This Template?

Building AI agents requires a solid foundation. This template eliminates boilerplate setup so you can focus on what matters: **building intelligent agents**.

- **Zero to Agent in Minutes** - Authentication, database, and API routes ready to go
- **Agent-Ready Architecture** - Clean structure for adding AI integrations
- **Production-Grade Stack** - Battle-tested technologies that scale
- **Type-Safe Everything** - Full TypeScript support for reliable agent logic

## ✨ Features

### ✅ What's Included

- **Next.js 16.0.3** - App Router with React 19 and Turbopack
- **Bun v1.2.0** - Fast JavaScript runtime and package manager
- **PostgreSQL 14+** - Robust SQL database for agent memory/state
- **Drizzle ORM 0.44.7** - Type-safe database toolkit with migrations
- **Better Auth 1.3.2** - Complete authentication system pre-configured
- **Drizzle Studio** - Visual database management (fully local)
- **Tailwind CSS v4** - Utility-first CSS framework
- **TypeScript** - Type safety throughout

### ❌ What's NOT Included (By Design)

- **No application-specific tables** - Only authentication tables exist
- **No business logic** - Clean slate for your agent logic
- **No pre-built UI components** - Minimal landing page
- **No opinionated AI frameworks** - Choose your own (LangChain, Vercel AI SDK, etc.)

This ensures you can start building immediately without removing or refactoring existing code.

## 📋 Prerequisites

- [Bun](https://bun.sh/) v1.2.0 or higher (required)
- [PostgreSQL](https://www.postgresql.org/) 14+ (required for local development)
- Node.js is **not** required - this project uses Bun as the runtime

### PostgreSQL Installation Options

Choose one of the following options to install PostgreSQL:

#### Option 1: Docker (Recommended)

```bash
docker run -d \
  --name agent-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=agent_dev \
  -p 5432:5432 \
  postgres:16-alpine
```

#### Option 2: Homebrew (macOS)

```bash
brew install postgresql@16
brew services start postgresql@16
createdb agent_dev
```

#### Option 3: Native Installation

- **macOS**: Download from [Postgres.app](https://postgresapp.com)
- **Windows**: Download from [PostgreSQL.org](https://www.postgresql.org/download/windows/)
- **Linux**: Use your package manager (apt, yum, etc.)

## 🚀 Quick Start

### 1. Install Dependencies

```bash
bun install
```

### 2. Set Up Environment Variables

Create a `.env` file with your PostgreSQL connection string:

```bash
cp .env.example .env
```

Update the `DATABASE_URL` in `.env`:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/agent_dev
```

### 3. Run Setup

This will configure environment variables, generate migrations, apply them, and seed test data:

```bash
bun run setup
```

### 4. Start Development Server

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 5. Visual Database Editor

Run Drizzle Studio to visually manage your database:

```bash
bun run dev:studio
```

This will open Drizzle Studio at [https://local.drizzle.studio](https://local.drizzle.studio)

**Note for Safari/Brave users**: These browsers block localhost by default. You have two options:

1. **Install mkcert** (one-time setup):

   ```bash
   # macOS
   brew install mkcert
   mkcert -install
   ```

2. **Use Chrome/Firefox** - They work without additional setup

3. **Disable Brave Shields** - If using Brave browser

## 📜 Available Scripts

### Database Management

- `bun run db:generate` - Generate migration files from schema changes
- `bun run db:migrate` - Apply migrations to PostgreSQL
- `bun run db:seed` - Populate database with test data
- `bun run db:clean` - Drop all tables from database
- `bun run generate:main-schema` - Generate schema documentation

### Development

- `bun run dev` - Start Next.js development server
- `bun run dev:studio` - Start Drizzle Studio (database UI)
- `bun run build` - Build for production
- `bun run start` - Start production server
- `bun run format` - Format code with Prettier
- `bun run format:check` - Check code formatting

### Setup

- `bun run setup` - Complete one-command initialization (environment, database, migrations, seed)

## Project Structure

```
agent-template-nextjs/
├── src/
│   ├── app/               # Next.js App Router pages & API routes
│   └── libs/
│       └── db/            # Database configuration
│           ├── index.ts   # Database connection (PostgreSQL)
│           └── schema.ts  # Drizzle schema definitions
├── db/                     # Database files
│   └── main/              # SQL files
│       ├── schema.sql     # Auto-generated schema documentation
│       └── seed.sql       # Test data
├── drizzle/               # Migration files (auto-generated)
├── scripts/               # Setup and utility scripts
│   ├── setup.ts           # Main setup orchestration
│   ├── setup-env.ts       # Environment configuration
│   ├── migrate.ts         # Apply migrations
│   ├── seed.ts            # Seed database
│   └── clean-database.ts  # Database cleanup
├── drizzle.config.ts      # Drizzle ORM configuration
└── package.json
```

## 🛠️ Technology Stack

| Technology | Version | Purpose |
|------------|---------|----------|
| Next.js | 16.0.3 | React framework with App Router |
| React | 19.2.0 | UI library |
| Bun | 1.2.0+ | Runtime & package manager |
| PostgreSQL | 14+ | Database (agent memory/state) |
| Drizzle ORM | 0.44.7 | Type-safe database toolkit |
| Better Auth | 1.3.2 | Authentication system |
| Tailwind CSS | 4.x | Utility-first styling |
| TypeScript | 5.x | Type safety |
| Zod | 3.24.2 | Schema validation |

## 🔐 Environment Variables

Create a `.env` file (or run `bun run setup`):

```env
BETTER_AUTH_SECRET=your-secret-key-here
BETTER_AUTH_URL=http://localhost:3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/agent_dev
```

For production:

```env
BETTER_AUTH_SECRET=your-production-secret-here
BETTER_AUTH_URL=https://yourdomain.com
DATABASE_URL=postgresql://username:password@host:port/database?sslmode=require
```

See `.env.example` for reference.

## 🗃️ Database Configuration

This project uses **PostgreSQL** for all environments (development and production). The `DATABASE_URL` environment variable is required.

## 🗄️ Database Schema

The database includes **only** Better Auth tables for authentication:

- `user` - User accounts
- `session` - User sessions
- `account` - OAuth provider accounts
- `verification` - Email and password reset tokens

View the full schema in `db/main/schema.sql` (auto-generated).

## 🔧 Extending the Template

Since this is a template stack, you'll want to add your own tables and business logic. Here's how:

### Adding New Tables

1. **Define your schema** in `src/libs/db/schema.ts`:

```typescript
import { pgTable, text, timestamp, integer, boolean } from 'drizzle-orm/pg-core';

// Example: Add a posts table
export const posts = pgTable('posts', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  content: text('content').notNull(),
  published: boolean('published').default(false),
  authorId: text('author_id')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at', { mode: 'date' }).notNull(),
  updatedAt: timestamp('updated_at', { mode: 'date' }).notNull(),
});

// Add relations
export const postsRelations = relations(posts, ({ one }) => ({
  author: one(user, {
    fields: [posts.authorId],
    references: [user.id],
  }),
}));

export const userRelations = relations(user, ({ many }) => ({
  sessions: many(session),
  accounts: many(account),
  posts: many(posts), // Add this line
}));
```

2. **Generate migration**:

```bash
bun run db:generate
```

This creates a new file in `drizzle/` with your changes.

3. **Apply migration**:

```bash
bun run db:migrate
```

4. **Verify in Drizzle Studio**:

```bash
bun run dev:studio
```

### Example: Products Table

Here's another example for an e-commerce application:

```typescript
export const products = pgTable('products', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  price: integer('price').notNull(), // Store as cents
  stock: integer('stock').notNull().default(0),
  createdAt: timestamp('created_at', { mode: 'date' }).notNull(),
  updatedAt: timestamp('updated_at', { mode: 'date' }).notNull(),
});
```

### Seeding Your Data

Add seed data in `db/main/seed.sql`:

```sql
-- Insert sample posts
INSERT INTO posts (id, title, content, published, author_id, created_at, updated_at) 
VALUES 
  ('post-1', 'First Post', 'Hello, World!', true, 'user-1', NOW(), NOW()),
  ('post-2', 'Second Post', 'More content here', false, 'user-1', NOW(), NOW());
```

Then run:

```bash
bun run db:seed
```

## 🤖 Building Your Agent

This template is optimized as a starting point for agentic AI projects. Here are some ideas to extend it:

### Recommended AI Integrations

- **[Vercel AI SDK](https://sdk.vercel.ai/)** - Streaming AI responses, tool calling
- **[LangChain.js](https://js.langchain.com/)** - Agent orchestration, chains, memory
- **[OpenAI API](https://platform.openai.com/)** - GPT models, function calling
- **[Anthropic API](https://www.anthropic.com/)** - Claude models

### Example: Adding AI Chat Endpoint

```typescript
// src/app/api/chat/route.ts
import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

export async function POST(req: Request) {
  const { messages } = await req.json();
  
  const result = await streamText({
    model: openai('gpt-4-turbo'),
    messages,
  });

  return result.toDataStreamResponse();
}
```

### Agent State & Memory

Use PostgreSQL to store:
- Conversation history
- Agent memory/context
- Tool execution logs
- User preferences

## 📝 Development Notes

- This project uses **Bun runtime**, not npm or Node.js
- **PostgreSQL** is required for all environments
- Use **Drizzle Studio** for visual database management (`bun run dev:studio`)
- Migrations are applied sequentially from `drizzle/` directory
- TypeScript path alias `@/*` maps to project root

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Bun Documentation](https://bun.sh/docs)
- [Drizzle ORM Documentation](https://orm.drizzle.team/)
- [Better Auth Documentation](https://www.better-auth.com/)
- [Vercel AI SDK](https://sdk.vercel.ai/)

## 🚀 Deploy

Deploy to [Vercel](https://vercel.com) with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/agent-template-nextjs)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built for the agentic AI era.** 🤖
