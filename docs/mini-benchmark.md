# Your mini-benchmark (don't trust vendor numbers)

There is no universal benchmark for code review quality. The only number you can
trust is one you measured on **your** code.

## How to run it

1. Audit the codebase. Find the issues yourself first.
2. Run each layer (L2 → L3 → L4, optionally L5).
3. For each issue you found, mark whether each layer **caught** it (✅) or **missed** it (❌).
4. Fill the table below. Keep it honest — a miss is the most useful cell.

## Issues you found (list before the table)

<!-- Example: 1) endpoint X allows behavior Y because invariant Z is not enforced. -->

## Coverage table (fill in)

| # | Issue (your description) | Class | L2 ESLint/Semgrep | L3 local AI | L4 PR bot | L5 ultra/BugBot | Human |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |
| 5 | | | | | | | |

## What to expect (from the research)

- **Layer 2** catches recognizable patterns and misses context-dependent logic.
- AI layers are **non-deterministic** — run twice; results differ.
- The human row should be strongest where correctness depends on business intent.

## Reflection (answer in your PR)

- Which layer gave the best **signal-to-noise** for your issue set?
- Which issue did every automated layer miss, and **why** (what context was needed)?
- Which **metric** would you track to know review is working
  (precision / acceptance / escaped defects / time-to-merge)?
