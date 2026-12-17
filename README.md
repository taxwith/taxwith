# TaxWith.si — PUBLIC OPEN-CORE

> **Repository Boundary (Non-Negotiable):** This repository is **Public Open-Core** (`taxwith` organization) so taxpayers and security auditors can inspect every prompt, extraction rule, and MCP handoff.
> - **ZERO** IRS credentials, ETIN/EFIN/PTIN secrets, or private EA back-office logic.
> - **ZERO** server-side client PII persistence.
> - Brand usage is governed by [`TRADEMARKS.md`](./TRADEMARKS.md).

## Packages & Apps

- `packages/skill-prompts` — ChatGPT, Claude, and Muse skill manifests & document extraction templates targeting `@taxir/core`
- `packages/classifier` — Deterministic complexity/risk classifier & out-of-scope guardrails (FBAR, `Form 1040-NR`, dual-status)
- `packages/review-packet` — Client-side zero-PII `TaxIR` + RFC 6901 provenance draft seed bundler for portable export or EA handoff
- `packages/mcp-client` — Auditable MCP client configuration (defaults to `FileWith.ai`; users may also export drafts to any third-party filing app)
- `apps/web` — Reserved / deferred post-V1 *(V1 runs strictly inside AI agent apps—ChatGPT, Claude, Muse—with no `taxwith.si` consumer web app)*

## Local `@taxir/*` Development

Run `TAXIR_LOCAL=1 pnpm install` to link `@taxir/*` directly to `../taxir/packages/*` via `.pnpmfile.cjs`.
