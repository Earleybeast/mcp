# Roadmap

> **Scope:** public extraction of the architecture and phase plan. Internal detailed plan lives on the Help Tech tracker.
> **Status:** pre-alpha. This document is the _intended_ shape of the project; none of the phases below are implemented yet beyond the scaffold.

Development begins in earnest after Help Tech's **May 1, 2026 go/no-go** decision. First commits (if approved) land the week of **May 4, 2026**. Public alpha targets **mid-May 2026**.

## Architecture at a glance

- **MCP server (TypeScript).** The app _is_ an MCP server. Every capability is a tool. Web UI, Claude Desktop, Cursor, and custom agents are all equal clients.
- **Storage.** SQLite local-first by default. PostgreSQL supported for multi-user / self-hosted-for-others deployments. Encryption at rest.
- **Banking connectors.** SimpleFIN-first (read-only, proven with Actual Budget). CSV/OFX import. Plaid as a premium hosted-tier option.
- **Categorization engine.** Layered:
  - **Rule engine** — merchant/MCC rules handle the easy 70–80% with zero latency, no LLM cost.
  - **Local LLM** — Llama 3 8B via `llama.cpp` handles the ambiguous 15–25%. Runs on the user's hardware.
  - **Cloud LLM** — opt-in for edge cases (< 5% of transactions). Disabled by default.
- **Conversational surface.** Natural-language budgeting and insights through the MCP tool catalog. No chat-widget-bolted-onto-CRUD.

## Phases

### Phase 1 — Foundation (weeks 1–2)

- MCP server with stable tool contract (`list_accounts`, `list_transactions`, `create_transaction`, `import_csv`).
- SimpleFIN connector — read-only account + transaction sync.
- CSV/OFX one-shot import (Hiro export support included so migrating users aren't locked out May 13).
- SQLite schema with migrations.
- Basic MCP Inspector smoke tests and a CLI for inspection.

### Phase 2 — Categorization (weeks 3–4)

- Merchant-rule engine with user-editable rules.
- Local-LLM categorization path (Llama 3 8B via `llama.cpp`).
- Opt-in cloud LLM fallback with explicit per-transaction consent.
- Anomaly detection on recurring transactions and category deltas.
- Spending-insights tools exposed over MCP.

### Phase 3 — Conversational UX (weeks 5–6)

- First-class conversational budgeting tool (`define_budget`, `check_budget`, `project_runway`).
- Proactive alerts (large transactions, unusual merchants, predicted overdrafts) surfaced as MCP resources.
- Minimal web UI that exercises the MCP catalog directly — not a separate API.
- Multi-device handoff for hosted users.

### Phase 4 — Public alpha (week 7)

- Self-hostable alpha release: Docker image + `docker compose up` quickstart.
- Show HN / Product Hunt launch.
- Public docs site and onboarding flow.
- Waitlist → alpha invitation pipeline.

## Non-goals (for now)

- **Investment / brokerage integrations.** We're focused on day-to-day finances first.
- **Closed-source cloud-only features that are not also buildable in the self-hosted core.** The hosted version uses the same core.
- **Tax preparation.** Data export to tax tools is in scope; preparation is not.

## How this document evolves

This `ROADMAP.md` is the public-facing summary. The authoritative plan — including dependencies, owner assignments, and internal deadlines — lives on Help Tech's private tracker. When the roadmap here changes, this file changes; the private plan is the source of truth.
