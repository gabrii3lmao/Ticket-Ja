# Swagger module files

Status: done (2026-12-20)

## Goal

Move controller-level Swagger metadata out of controllers into per-module
`*.swagger.ts` files so controllers stay focused and API docs are easier to
find and edit.

## Current state

- Added `src/<module>/<module>.swagger.ts` for `admin`, `auth`, `category`,
  `event`, `health`, `order`, `ticket`, and `venue`.
- Each file exports composed decorators built with `applyDecorators`:
  `Api<Module>Tags()` on the controller and `Api<Action><Resource>()` on each
  handler.
- Controllers contain no `@nestjs/swagger` imports; existing summaries,
  statuses, and descriptions were preserved verbatim.
- DTO `@ApiProperty` decorators remain in `dto/*.dto.ts` next to validation
  decorators (intentional).
- `coupon.controller.ts` had no Swagger decorators and was left unchanged.
  `user` and `payment` have no controllers.

## Decisions / constraints

- File naming is singular, matching module names: `<module>.swagger.ts`.
- Decorator naming: `Api<Module>Tags` and `Api<Action><Resource>`.
- Keep non-Swagger decorators (routing, `@Public`, `@Roles`, throttling,
  caching) in controllers.
- Do not change documented endpoint behavior in a docs-only extraction.

## Verification

- `yarn build` passed.
- `yarn test` passed (9 suites, 38 tests).
- ESLint on all changed source files passed.
- Full `yarn lint` still reports 4 pre-existing errors in
  `test/integration/**`.

## Next steps

- None for this change. New controllers should follow this convention.
- Possible follow-up (not requested): add docs for coupon endpoints or
  deduplicate repeated response metadata.
