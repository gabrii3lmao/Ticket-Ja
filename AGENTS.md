# AGENTS.md — Ticket Já

NestJS 11 + Prisma 7 API at the repo root, with a standalone Nuxt 4 SPA in `client/`.

## Boundaries

- Root = API (`src/`, `prisma/`, `test/`, `docs/`). `client/` is a separate Yarn 4 project with its own `package.json`, lockfile, and [`client/AGENTS.md`](client/AGENTS.md) — read that before editing anything under `client/`.
- Use `yarn` (Yarn 4 via Corepack), never `npm`. From the root, use `yarn --cwd client ...` for client tasks.
- `generated/prisma/` is generated and gitignored. Never edit it. Import the client from `generated/prisma/client` and enums from `generated/prisma/enums` — not `@prisma/client`.
- `dist/` is build output (`dist/src/main.js` is what `yarn start:prod` runs).

## Feature context (`features/`)

- For every medium or large change (new module or purchase/event flow, refactor, schema migration, cross-cutting behavior), create or update a note at `features/<kebab-case>.md` (for example `features/swagger-module-files.md`). Small fixes and typo-only changes do not need one.
- Before starting a new session, check `features/` for the relevant note and continue from its **Next steps** instead of rediscovering context. Update the existing note for the same feature instead of creating a duplicate.
- Keep the note current while working: goal, current state, decisions/constraints, files touched, verification run, and open next steps. Update it before ending a session or handing off.
- Commit the feature note together with the related code change.

## Setup

```bash
corepack enable
yarn install && yarn --cwd client install
cp .env.example .env
docker compose up -d                 # Postgres 15 + Redis; both required
yarn prisma generate                 # required after clone and after schema changes
yarn prisma migrate deploy           # or: yarn prisma migrate dev --name <name>
yarn prisma db seed
```

- Seed users: `admin@email.com`, `organizer@email.com`, `maria@email.com` — password `123456`.
- `yarn dev` runs API + client concurrently. `yarn start:dev` (API only), `yarn --cwd client dev` (client only).
- No backend `typecheck` script; `yarn build` (`nest build`) is the compile/type check.
- `yarn lint` runs ESLint with `--fix`; it ignores `client/**`, `*.spec.ts`, and `*.e2e-spec.ts`. Husky + lint-staged runs eslint, prettier, and related unit tests on staged `src/**/*.ts` only.

## Tests

- `yarn test` — unit specs only (`src/**/*.spec.ts`). They currently cover only guards, filters, pipes, validators, and similar cross-cutting code; service behavior is tested in integration suites.
- Run one unit spec: `yarn test src/auth/guards/roles.guard.spec.ts`.
- `yarn test:integration` — Testcontainers (`postgres:15-alpine`) started per run, migrations applied automatically, `--runInBand`, config `test/jest-integration.json`, specs `test/integration/**/*.integration-spec.ts`. Never touches the DB in `.env`.
- Run one integration spec: `yarn test:integration test/integration/order/order.integration-spec.ts`.
- Integration suites require a container runtime. On rootless Podman the socket is auto-detected and Ryuk is disabled; ensure it runs first: `systemctl --user start podman.socket`.
- `yarn test:all` = unit + integration. `yarn test:e2e` boots the full `AppModule` against the services in `.env` (no Testcontainers) and runs `test/*.e2e-spec.ts`.
- Integration tests use `createIntegrationModule` from `test/integration/support/test-module.ts` (in-memory cache) and fixtures from `support/factories.ts`. Known gaps are intentionally `it.todo(...)`; don't replace them with assertions against incorrect behavior.
- Unit specs importing `PrismaService` must mock the generated client (see `src/common/filters/prisma-exception.filter.spec.ts`).

## Runtime / framework gotchas

- Every route is prefixed `/api`; Swagger is at `/docs` and disabled when `NODE_ENV=production`.
- Auth is default-deny: global `JwtAuthGuard` requires a JWT unless `@Public()`. Use `@Roles(...)` for role gates and `@CurrentUser(ActiveUserPipe)` to get the user (reloaded from DB). Global guard order: JWT → Roles → Throttler.
- `ValidationPipe` uses `whitelist`, `forbidNonWhitelisted`, and `transform`: DTO fields must have `class-validator` decorators or requests fail with 400.
- Redis backs both the cache (`@nestjs/cache-manager`) and rate-limit storage; health checks Postgres + Redis.
- Throttlers: `short` 3/s, `medium` 20/10s, `long` 100/min. Per-route overrides: `POST /auth/register` and `POST /auth/signin` 3/s, `POST /order` 5/10s. Admin GET listing/detail routes and organizer event listings use `@SkipThrottle({ short: true })` to avoid 429s from pages firing multiple queries.
- Public catalog reads use `CacheInterceptor` (60s TTL). There is no cache invalidation on writes.
- `GET /api/health` is `@Public()`, skips throttling, and in production requires header `x-api-key` matching `HEALTH_CHECK_SECRET` (otherwise 404).
- Controller-level Swagger metadata lives in `src/<module>/<module>.swagger.ts` as composed decorators (`applyDecorators`): `Api<Module>Tags()` on the controller and `Api<Action><Resource>()` per handler. Don't inline `@nestjs/swagger` decorators in controllers; keep DTO `@ApiProperty` next to validation decorators.
- Prisma 7 specifics: no `url` in `prisma/schema.prisma`; `prisma.config.ts` loads `.env` and supplies `DATABASE_URL`, and `PrismaService` uses the `@prisma/adapter-pg` adapter. `Decimal` money fields serialize as JSON strings.
- `OrganizerAplication` (single `p`) is the actual schema/Prisma model name — match it unless doing a deliberate migration/rename.
- `ServeStaticModule` only mounts the SPA when `public/` (or `CLIENT_DIST_PATH`) exists. The Dockerfile builds the client with `yarn generate` in `client-builder` and copies `.output/public` into `public/`.

## Docs

- `README.md`, `docs/ARCHITECTURE.md`, `docs/PAYMENTS.md`, `docs/API.md` explain design/endpoints. Some doc references to individual service spec files are stale — trust `src/**/*.spec.ts` and `test/integration/**/*.integration-spec.ts` for what's actually tested.
