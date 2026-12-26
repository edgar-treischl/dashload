# Copilot Instructions for Dashload

This project is a **Payload 3.0 CMS** with **Next.js 16** frontend, using **PostgreSQL**, **TypeScript**, and **pnpm** as the package manager.

## Build, Test, and Lint Commands

### Development
- **Start dev server**: `yarn dev` (recommended) or `pnpm dev`
- **Clean dev (clears .next cache)**: `yarn devsafe` or `pnpm devsafe`
- **Note**: Use `yarn` instead of `pnpm` for setup and development—pnpm v11.x has strict build approval requirements that cause issues with this template

### Build & Production
- **Build**: `pnpm build`
- **Start production server**: `pnpm start`

### Testing
- **Run all tests** (integration + e2e): `pnpm test`
- **Integration tests only** (Vitest + jsdom): `pnpm test:int`
- **E2E tests only** (Playwright): `pnpm test:e2e`
- **Watch integration tests**: `pnpm test:int --watch`

### Linting & Code Quality
- **Lint**: `pnpm lint`
- **Format** (via Prettier): Files use single quotes, trailing commas, 100 char line width, no semicolons

### Payload CMS Utilities
- **Generate type definitions**: `pnpm generate:types`
- **Generate import map**: `pnpm generate:importmap`
- **Payload CLI**: `pnpm payload [command]`

## High-Level Architecture

### Project Structure
```
src/
├── app/                      # Next.js App Router
│   ├── (payload)/            # Payload admin & API routes
│   │   ├── admin/            # Payload CMS admin panel
│   │   ├── api/              # API routes: GraphQL, REST, Payload endpoints
│   │   └── layout.tsx
│   ├── (frontend)/           # Public-facing frontend
│   │   ├── page.tsx
│   │   └── layout.tsx
│   └── my-route/             # Example custom API route
├── collections/              # Payload collection definitions
│   ├── Users.ts              # Auth-enabled user collection
│   └── Media.ts              # Media upload collection
└── payload.config.ts         # Payload CMS configuration
```

### Layered Architecture
1. **Frontend Layer** (`(frontend)` route group): Public pages built with React/Next.js
2. **Admin/API Layer** (`(payload)` route group): Payload CMS admin UI and REST/GraphQL APIs
3. **Collections** (`src/collections/`): Data models (Users, Media) with Payload field definitions
4. **Configuration** (`payload.config.ts`): CMS setup, database adapter, plugins, editors

### Database
- **PostgreSQL** via `@payloadcms/db-postgres` adapter
- Connection via `DATABASE_URL` environment variable
- Payload auto-generates TypeScript types in `src/payload-types.ts`

### Authentication
- **Users collection** has `auth: true` enabled
- Login required for admin panel access

## Key Conventions

### TypeScript & Imports
- Path alias `@/*` maps to `src/*` (defined in `tsconfig.json`)
- Path alias `@payload-config` maps to `src/payload.config.ts`
- Use these aliases for imports instead of relative paths

### Collections
- Payload collections are TypeScript objects implementing `CollectionConfig`
- Defined in `src/collections/` and imported into `payload.config.ts`
- Each collection exports a named config (e.g., `Users`, `Media`)

### Next.js Route Groups
- `(payload)` group contains admin and API routes (Payload-managed)
- `(frontend)` group contains public-facing frontend pages
- Use route groups to organize different sections without affecting URL structure

### Environment Variables
- **Required**: `DATABASE_URL`, `PAYLOAD_SECRET`
- Load from `.env` file (see `.env.example`)
- Payload generates types from schema; no manual typing of collections needed

### Testing Organization
- **Integration tests** (`tests/int/*.int.spec.ts`): Vitest + jsdom, test React components and API logic
- **E2E tests** (`tests/e2e/*.e2e.spec.ts`): Playwright, test full user workflows
- **Test helpers** (`tests/helpers/`): Reusable utilities like login, database seeding

### Code Style
- **ESLint config**: Extends `next/core-web-vitals` and `next/typescript`
- **Prettier config**: Single quotes, trailing commas, 100-char line width, no semicolons
- **Unused vars**: Prefix with `_` to suppress warnings (e.g., `_unused`)
- **Generated files**: `src/payload-types.ts` and `src/payload-generated-schema.ts` are auto-generated and ignored by ESLint

### Node & Package Manager
- **Node**: Version 22.23.5+ (or 24.22.3+ or 26.13.1+)
- **pnpm**: Version 9+ required
- Dependencies locked in `pnpm-lock.yaml`

## Important Notes

- Changes to `src/collections/` or Payload config require restarting the dev server
- Run `pnpm generate:types` after schema changes to sync TypeScript definitions
- Docker Compose available in `docker-compose.yml` for PostgreSQL setup (modify `MONGODB_URL` env var if needed—currently defaults to MongoDB but config uses PostgreSQL)
- The admin panel is at `/admin` when running dev server
- Payload requires both `PAYLOAD_SECRET` and valid `DATABASE_URL` to start
