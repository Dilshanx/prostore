# ProStore

Full-stack e-commerce platform built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Prisma**, and **Neon serverless PostgreSQL**.

**Live Demo:** [prostore-ashy-iota.vercel.app](https://prostore-ashy-iota.vercel.app)

---

### Highlights
- **Server-First Architecture:** Built on Next.js 15 App Router with React Server Components, server actions (`lib/actions/`), and `server-only` boundaries.
- **Serverless PostgreSQL & Type-Safe Data Layer:** Uses Prisma 6 with `@prisma/adapter-neon` and `@neondatabase/serverless` for edge-ready database access, plus reproducible seeding (`db/seed.ts`).
- **Modern Storefront UI:** Responsive component system built with Tailwind CSS v4, Radix UI / shadcn/ui primitives, Lucide icons, and dark/light theme support (`next-themes`).

### Tech Stack
- **Framework:** Next.js 15, React 19, TypeScript 5
- **Database & ORM:** Neon PostgreSQL, Prisma 6 (`@prisma/adapter-neon`)
- **Styling & UI:** Tailwind CSS v4, Radix UI, shadcn/ui, `next-themes`

### Project Structure
```text
├── app/           # Next.js App Router pages, layouts, loading & not-found states
├── components/    # Shared layout components and shadcn/ui primitives
├── db/            # Neon/Prisma client configuration and database seed scripts
├── lib/           # Server actions, constants, and shared utilities
└── prisma/        # Prisma schema (Product data model & PostgreSQL config)
```

### Getting Started
```bash
npm install
npx prisma generate
npm run dev
```

Set `DATABASE_URL` in `.env` pointing to your Neon/PostgreSQL instance before running migrations or seeding (`npx tsx db/seed.ts`).
