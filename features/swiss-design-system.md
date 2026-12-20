# Swiss Minimalist design system (client)

Status: in progress — implementation complete, pending final verification and commit
(2026-12-20)

## Goal

Restyle the Ticket Já Nuxt SPA (`client/`) with a Swiss Minimalist identity:
paper/ink palette with a single signal red, Inter display typography, IBM Plex
Mono for metadata, 12-column grid, square corners, hairline borders, restrained
motion, and Lucide icons. Only markup, classes, presentational components and
Nuxt UI theme config change — API integrations, composables, stores, middleware,
routes and business logic stay intact.

## Current state

All phases are implemented on `main` in the working tree (phased commits after
verification):

1. **Foundations**
   - `app/assets/css/main.css`: full palette scales (`paper`, `surface`, `ink`,
     `accent`), zeroed radius scale, Nuxt UI `--ui-*` surfaces, base layer,
     selection/focus styles, utilities (`grid-12`, `mono-meta`, `display-xl/l/m`,
     `rule`, `scrollbar-none`), page transitions, reduced-motion guards.
   - `app/app.config.ts`: Nuxt UI colors (`primary: accent`, `neutral: ink`,
     `success/info: ink`, `warning/error: accent`) and mono form labels.
   - `nuxt.config.ts`: `ui.colorMode: false` (light only), Inter 400–800 and IBM
     Plex Mono 400/500 via `@nuxt/fonts`, `lang="pt-BR"` + meta in `app.head`.
   - `app/app.vue`: red top loading bar, route transition.
   - `app/layouts/default.vue`, `app/layouts/admin.vue`: shell layouts with
     mobile admin top bar and modal nav.
   - Removed the dark-only `brand-*`/`gray-*`/`dark:` tokens and
     `font-[family-name:var(--font-family-display)]` references from `app/`.
2. **Primitives**
   - New: `AppContainer`, `SectionHeader`, `PageHeader`, `DataTable`,
     `TicketStub`, `AccountNav`.
   - Reworked: `StatusBadge` (square hairline + mono uppercase + semantic dot),
     `EmptyState` (editorial left-aligned), `SearchBar` (rule-only input +
     square submit), `CheckoutSteps` (numbered hairline), `SkeletonEventCard`,
     `QrCodeTicket` (corner marks, ink/paper QR).
   - Removed `CategoryFilter` (was visual-only; category is not an API filter).
3. **Public catalog**
   - `pages/index.vue`: asymmetric 7/5 hero with oversized headline, accent
     period, right-hand agenda panel (count + next event), search rule, featured
     grid, ink organizer band.
   - `pages/eventos/index.vue`: filter rail with real API params — search
     (`name`), `city`, and sort (`startDate`/`name`/`createdAt`), mono
     pagination.
   - `pages/eventos/[id].vue`: 8/4 split, definition-list metadata, sticky
     ticket panel.
   - `EventCard` (4:5 poster, featured 16:10 first item spanning 2 cols),
     `EventGrid`, `TicketSelector`.
   - `AppHeader` (sticky paper, TJ mark, mono nav, square CTA, mobile modal
     menu) and `AppFooter`.
4. **Checkout & confirmation**
   - `pages/checkout/index.vue`: 7/5 split, numbered steps, sticky
     `OrderSummary`; idempotency key preserved.
   - `pages/checkout/confirmacao.vue`: oversized mono order ID, total, status,
     reserve countdown, actions.
5. **Auth & account**
   - `pages/login.vue`, `pages/cadastro.vue`: split editorial layouts
     (heading rail + form), buyer/organizer toggle preserved.
   - `pages/minha-conta/index.vue`, `ingressos.vue` (TicketStub + QrCodeTicket),
     `pedidos.vue`, `organizador.vue` (application status/resubmit flow).
   - Shared `AccountNav` tabs on all account screens.
6. **Admin & organizer**
   - `AdminSidebar`: 240px paper sidebar, mono section label, ink-filled active
     item.
   - `pages/admin/index.vue` and `pages/organizador/index.vue`: hairline KPI
     strips, no colored chips.
   - `admin/pedidos/index.vue` + `[id].vue`, `admin/organizadores/index.vue` +
     `[id].vue`; shared `DataTable` for events, venues, categories, payments and
     organizer applications.
   - `EventListPage`, `VenueListPage`, `EventFormPage`, `VenueFormPage`,
     `EventForm`, `VenueForm`, `CategoryManager`, `TicketSelector`.

## Decisions / constraints

- **Light only**: `ui.colorMode: false`; no `dark:` utilities anywhere.
- **Two-red system**: `accent-400` (`#E53935`) for rules, dots, display type
  hover/accent punctuation; `accent-500` (`#C62828`, AA 5.62:1 on white) is the
  Nuxt UI `primary`, used for fills and small text.
- **Neutral accessibility**: `ink-500` is `#6B6B66` (4.99:1 on paper) so muted
  UI text meets AA; raw `muted` `#777772` stays available as `--color-muted` for
  decorative/large use only.
- **Square corners**: Tailwind `--radius-*` tokens are zeroed in `@theme`, so
  Nuxt UI `rounded-md/lg/xl` render square. `rounded-full` remains circular.
- Do not override Nuxt UI slots that carry layout classes in `app.config.ts`
  (merging replaces rather than appends). Only `formField.label` is overridden.
- **Fonts** load through `@nuxt/fonts` (bundled with Nuxt UI) from Google;
  fallback stack includes Helvetica Neue.
- Icons: `@iconify-json/lucide` added as a direct dependency.

## Pre-existing behavior preserved (not fixed)

- Category filtering is not supported by the public API (`GET /event` has no
  category param). The old visual-only `CategoryFilter` was removed; discovery
  now exposes only real API filters (search, city, sort).
- `pages/minha-conta/pedidos.vue` calls `useMyOrdersQuery()` but renders
  ticket-shaped fields (pre-existing mismatch), kept as-is.
- Admin payments list defaults to `status: 'PENDING'`, kept as-is.
- Admin GET endpoints keep `@SkipThrottle({ short: true })`.

## Files touched

- Config: `client/nuxt.config.ts`, `client/package.json`,
  `client/yarn.lock`, new `client/app/app.config.ts`.
- Styles: `client/app/assets/css/main.css`.
- App shell: `client/app/app.vue`, `client/app/layouts/{default,admin}.vue`.
- Components: `client/app/components/{layout,ui,event,venue,order}/*.vue`
  (deleted `client/app/components/ui/CategoryFilter.vue`;
  added `AppContainer`, `SectionHeader`, `PageHeader`, `DataTable`,
  `TicketStub`, `AccountNav`).
- Pages: all files under `client/app/pages/**`.

## Verification

- `yarn build` passed (Inter + IBM Plex Mono downloaded and bundled; CSS
  contains `--color-accent-500:#c62828` and app config resolves
  `primary: accent`).
- Headless Firefox screenshots (`yarn preview`, 1440px and 390px) of `/`,
  `/eventos`, `/login`, `/cadastro` match the light Swiss layout.
- `yarn typecheck` is broken in this environment (pre-existing): `vue-tsc`
  fails to import `typescript/lib/tsc` against `typescript@7` — same baseline
  error as before this change. Use `yarn build` as the check.
- Grep for `dark:`, `brand-`, `gray-`, `font-family-display` under `app/`
  returns no matches.

## Next steps

- Run `yarn typecheck` once the `vue-tsc` / TypeScript 7 incompatibility is
  resolved upstream (or pin TypeScript 5) and clear any pre-existing page errors.
- Optional: verify admin/organizer screens and checkout against a running API
  + seeded database (preview screenshots covered public/auth routes only).
- Optional: add a server-backed category filter if the API gains one; fold it
  back into the discovery filter rail.
