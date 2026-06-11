# REVIEW.md — review-only rules

> Review agents read this as repo policy. Keep findings grounded in exact code
> paths and explain the data path or invariant that fails.

## Severity for this repo

- 🔴 **Important (blocks merge)** — only:
  - A request can access, modify, replace, or discover data outside the caller's
    allowed scope.
  - Request-controlled fields can change server-owned metadata or identity.
  - Input reaches domain/storage helpers without the intended schema constraints.
  - A leaked secret, raw stack trace, or internal error is returned to the client.
  - Tests assert behavior that conflicts with the intended API contract.
- 🟡 **Nit (non-blocking)** — style, naming, comments, micro-performance.
- 🟣 **Pre-existing** — already present before the change; flag separately.

## Verification bar

Before reporting a 🔴 finding, cite the exact `file:line`, describe the request
shape that triggers it, and name the invariant that fails. No proof, no 🔴.

## Repo-specific checks

- Route handlers must establish the caller before store reads/writes that depend
  on caller identity.
- Server-owned fields must be derived server-side, not accepted through request
  payloads, passthrough metadata, query params, or path params.
- Record-level checks must match the API contract, not incidental display fields
  or labels.
- Search/list paths must preserve the same data boundary as direct read paths.
- Schemas should reject or strip fields the API does not intentionally support.
- Tests should verify denial paths and cross-user boundaries, not only happy paths.
- Errors return via `lib/errors.ts` helpers — never raw internals.

## Nit volume

Max **5** 🟡 nits inline. Summarize the rest as a single count line. Do not
repeat what ESLint/Semgrep already enforce.

## Skip rules

- `node_modules/**`, `.next/**`, `dist/**`, `coverage/**`, lockfiles.
- Generated files, `*.tsbuildinfo`, `review-*.json` artifacts.

## Re-review convergence

On a re-review of the same PR, report 🔴 Important only. Mute nits already raised.

## Summary shape

Start the summary with a tally line:

`Tally — 🔴 <n> · 🟡 <n> · 🟣 <n>`

Then: blocking findings (with `file:line`), then a one-line verdict
(✅ mergeable / ❌ changes required).
