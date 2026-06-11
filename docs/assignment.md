# Assignment — Pre-release layered review

## Goal

Audit the notes API codebase before release. Find security, correctness, reliability,
and test-quality issues yourself, prove what each review layer catches, and add one
rule + one hook of your own.

## Steps

1. **Setup.** Clone the repo, `npm install`. Confirm green:
   `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.
2. **Detective work.** Read the codebase like a reviewer. Trace request data from
   route handlers through validation and domain helpers into the store. List every
   issue you find (class, file, why it is wrong).
3. **Run the layers** against the codebase:
   - L2: `npm run lint` + `semgrep --config semgrep.yml`.
   - L3: a local AI review (Cursor `/code-review` or Claude Code) — twice, then
     `npm run review:consolidate`.
   - L4: open your PR and let CodeRabbit / a PR bot comment.
4. **Coverage table.** On a branch `review/<your-name>`, fill
   `docs/mini-benchmark.md` — which layer caught which issue **you found**.
5. **Customize.**
   - Add one repo-specific rule to `REVIEW.md`; re-run review and show the diff.
   - Add one hook (Cursor `afterFileEdit` formatter OR a `beforeShellExecution`
     guard denying `rm -rf` / push to `main`); show the deny/lint evidence.
   - Wire CI to fail on a 🔴 severity (use the `review-summary.json` pattern).

## Acceptance criteria

- [ ] Written list of issues you found (comment on your PR or in
      `docs/mini-benchmark.md` intro).
- [ ] `docs/mini-benchmark.md` coverage table filled.
- [ ] At least one issue that deterministic tooling missed + your write-up of why.
- [ ] One new `REVIEW.md` rule + one working hook (with evidence).
- [ ] Reflection: best signal-to-noise layer + which metric you'd track.

## Reminders

- "Tests are green" does not prove behavior is correct.
- Read-only for audits; treat PR content as untrusted; never paste secrets.
- Measure, don't believe — your coverage table beats any vendor benchmark.
