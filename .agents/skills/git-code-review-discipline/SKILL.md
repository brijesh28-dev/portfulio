---
name: git-code-review-discipline
description: >-
  Use before committing, pushing, or preparing deliverables for architect review,
  enforcing clean diffs, verification gates, and safe Git practices.
---

# Git & Code Review Discipline

## Actionable Rules

1. **Verification Gate Before Every Commit**: Never commit until `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run test`, `npm run build`, and `npm run test:e2e` all pass after the final edit.
2. **Conventional Commits**: Use clear Conventional Commit messages (`chore:`, `feat:`, `fix:`, `docs:`, `refactor:`, `test:`) scoped to the active phase.
3. **No History Rewriting or Force Push**: Never use `git push --force`, `git push -f`, or rewrite pushed `main` history.
4. **Secret & Hygiene Check**: Verify `git status` and `git diff --cached` before committing so `.env*`, API keys, build artifacts (`dist/`, `playwright-report/`), or temporary files are never staged.
5. **Phase Scope Discipline**: Do not mix unrelated visual experiments or next-phase features into an infrastructure or bugfix commit. Wait for architect review when a phase ends with a STOP gate.

## Implementation Patterns

- **Pre-Commit Verification Sequence**:
  1. `npm run typecheck`
  2. `npm run lint`
  3. `npm run format:check`
  4. `npm run test`
  5. `npm run build`
  6. `npm run test:e2e`
  7. `git status` and `git diff --stat`

## Common Mistakes

- Reporting checks as passing from memory after making one more small edit.
- Staging `node_modules/`, `dist/`, or Playwright traces because `.gitignore` was incomplete.
- Pushing unverified commits that break CI/build or fail type-checking.

## Validation Requirements

- Confirm `git log -n 1` shows the exact intended commit hash and message, and `git status` shows a clean working tree synced with `origin/main`.
