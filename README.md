[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/samlakio20/best-household-budget-site-20261126-1457-entry/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/samlakio20/best-household-budget-site-20261126-1457-entry/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

# Household Ledger — The Miller Family Budget

A working household budget site, built for the [make.fun best household budget site bounty](https://make.fun/c/best-household-budget-site-20261126-1457).

The Miller family (Maya, Jordan, Leo, Nora — Columbus, Ohio) keeps its real November 2026 budget here: $6,850 take-home pay, $4,661 spent, $2,189 saved. Six pages, all drawn from one set of figures so they can never disagree:

- **Dashboard** — the month at a glance, spending donut, budget vs actual, goals and latest transactions
- **Budget** — all fourteen lines, planned vs actual, plus the 50/30/20 check
- **Planner** — an interactive calculator: edit income or any flexible line and watch savings update live
- **Goals** — four savings goals with progress and finish dates
- **Transactions** — the November ledger, filterable by category and searchable
- **How we budget** — six months of spending and saving, and the six rules the family lives by

The site is plain static files under `app/` — no build step, no network requests, works on desktop and phone. `main.ts` hands it in by writing `dossier.json` with the kit's vendored library.

Serve it locally with `node serve.ts`, then open http://localhost:8080.
