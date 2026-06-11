# 2026-06-lg-notes-api

A Next.js 16 notes API prepared for release. Demo auth via `Authorization: Bearer demo:<userId>`.

The full AI code-review stack is wired here — use it to run a **pre-release layered audit**
before shipping.

Slides: [koldovsky.github.io/2026-06-lg-codereview-slidev](https://koldovsky.github.io/2026-06-lg-codereview-slidev/)

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm test
npm run build
```

## API

| Method | Path | Auth |
|---|---|---|
| GET | `/api/health` | public |
| GET / POST | `/api/notes` | session |
| GET / PATCH / DELETE | `/api/notes/[id]` | owner-only |

## Review stack

| Layer | What | Where |
|---|---|---|
| 1 — Process | rules of the game, severity, gating | `docs/process.md`, `REVIEW.md` |
| 2 — Static | ESLint + Semgrep + CodeQL | `eslint.config.mjs`, `semgrep.yml`, `.github/workflows/codeql.yml` |
| 3 — Local agents + hooks | review rules, hooks, audit subagent, consolidate | `REVIEW.md`, `.cursor/hooks.json`, `.claude/`, `scripts/` |
| 4 — PR bots | CodeRabbit + Copilot | `.coderabbit.yaml`, `.github/copilot-instructions.md` |
| 5 — Cloud fleets | `/code-review ultra`, BugBot (docs) | `docs/process.md` |

## Assignment — pre-release audit

Your task: **audit this codebase** before release. Look for security, correctness,
reliability, and test-quality issues. Prove what each review layer catches.

Full steps: [`docs/assignment.md`](docs/assignment.md)

### Run the review layers

| Layer | What to run |
|---|---|
| L2 | `npm run lint` + `semgrep --config semgrep.yml` |
| L3 | Local AI review (Cursor `/code-review` or Claude Code) — **twice**, then `npm run review:consolidate` |
| L4 | Let CodeRabbit / Copilot comment on your PR |

### Submit your work

On a branch `review/<your-name>`:

1. Fill `docs/mini-benchmark.md` — issues **you found** × which layer caught them.
2. Add one rule to `REVIEW.md` and one hook (see `.cursor/hooks.json` examples).
3. Open **your** PR with the coverage table + reflection.

Also read `REVIEW.md` (review rules) and `docs/process.md` (policy).

## Hooks

- **Cursor**: `.cursor/hooks.json` — auto-lint on edit, deny dangerous shell.
- **Claude Code**: `.claude/settings.json` — same idea via `PostToolUse` /
  `PreToolUse`. See `.claude/agents/security-reviewer.md` for the read-only audit
  subagent and `.claude/commands/` for the consolidating review command.

## Security

The reviewer is an attack surface — see `docs/security.md` (prompt injection,
over-privileged reviewers, secret leakage).
