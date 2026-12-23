# 2ndhand

A thrift store tracker for a regular thrifter and her friends. It keeps track of what each of her stores is good for, whether it's open, and the facts that are easy to forget, like changing rooms or which stores take cards. Store records are shared, so friends keep them current together.

This repo held a small JavaScript prototype first. It's being rebuilt as a TypeScript app, and the prototype stays in the git history.

## Stack

Next 16 (App Router, Cache Components), React 19 with the React Compiler, TypeScript strict and Tailwind 4. Supabase with row-level security comes later in the rebuild.

## Run it

Needs Node 22. The first Playwright run needs its browser: `npx playwright install chromium`.

```
npm install
npm run dev          # http://localhost:3000
npm run lint
npm run typecheck
npm test             # Vitest unit and component tests
npm run test:e2e     # Playwright, on a phone and a desktop viewport, with axe
npm run build
npm run format       # Prettier, tabs
```

## How this was built

Ben Ferreira designed the product and the look, made the product decisions, and reviewed and merged every pull request. An AI coding agent (Kiro) wrote most of the code in those pull requests under his direction, following the rules in [`docs/agent-rules.md`](docs/agent-rules.md). Each commit the agent made carries an `Assisted-by` trailer, and the pull request history is the detailed record of how the app came together.
