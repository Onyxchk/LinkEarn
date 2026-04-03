# EarnLinks

## Overview

A full-stack link shortening & earning platform. Users generate short links, earn money per click (via Arolinks API), and can withdraw earnings to their UPI accounts. Admins can manage users, handle withdrawals, and configure earn amounts.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Auth**: bcryptjs + jsonwebtoken (cookie-based sessions)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (ESM bundle)
- **Link shortener**: Arolinks API

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   └── api-server/         # Express server (all routes + HTML pages)
│       └── src/
│           ├── middleware/auth.ts    # JWT cookie auth + admin middleware
│           └── routes/
│               ├── auth.ts          # login, register, logout
│               ├── dashboard.ts     # /dashboard, /api/generate-link
│               ├── profile.ts       # /profile
│               ├── withdrawal.ts    # /withdrawal, /withdrawal/request
│               ├── earn.ts          # /earn/:userId (credit page)
│               ├── admin.ts         # /admin, /admin/users, /admin/withdrawals, /admin/settings
│               ├── pages.ts         # Combines all page routers
│               └── health.ts        # /api/healthz
├── lib/
│   ├── db/schema/
│   │   ├── users.ts
│   │   ├── links.ts
│   │   ├── transactions.ts
│   │   ├── withdrawals.ts
│   │   └── config.ts
│   ├── api-spec/           # OpenAPI spec
│   ├── api-client-react/   # Generated React Query hooks
│   └── api-zod/            # Generated Zod schemas
└── scripts/                # Utility scripts
```

## Default Credentials

- **Admin**: `admin@example.com` / `admin123`

## Environment Variables

- `DATABASE_URL` — PostgreSQL connection string (auto-provisioned by Replit)
- `JWT_SECRET` — Secret for JWT signing (defaults to dev value, set in prod)
- `AROLINKS_API_KEY` — API key for Arolinks link shortener
- `SITE_URL` — Base URL for generating earn links (auto-detected if not set)

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 server. Serves both HTML pages and JSON API. Routes live in `src/routes/`. Uses cookie-based JWT auth.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts middleware and routers
- API routes: mounted at `/api` (health check)
- Page routes: mounted at `/` (login, dashboard, admin, etc.)
- Depends on: `@workspace/db`, `@workspace/api-zod`

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Tables: `users`, `links`, `transactions`, `withdrawals`, `config`.

- `pnpm --filter @workspace/db run push` — sync schema to DB

### `lib/api-spec` (`@workspace/api-spec`)

OpenAPI 3.1 spec + Orval codegen config.
