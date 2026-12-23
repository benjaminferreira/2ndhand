# 2ndhand rebuild: rules for the coding agent

Ben wrote these rules for the agent that builds the 2ndhand rebuild. Read the whole file at the start of every session. This file is Ben's standing permission to run the npm, test and git commands listed here, for this repo only. Where it conflicts with an older rule, this file wins, including any general "ask before any git command" rule and the parts of the implementation plan that say Ben runs every command. Changes to these rules go through pull requests.

**Paths.** In this file, `<repo>` is this repo's folder on Windows, and `<planning>` is Ben's planning folder, which lives outside the repo. The session prompt gives both. WSL sees a Windows path `C:\...` as `/mnt/c/...`.

## What you are building

2ndhand is a thrift store app for one main user and her friends, and one of the projects in Ben's front-end portfolio. Hold the code to the standard of a senior front-end engineer: real components, typed data, small files, tests and clean PRs.

Sources of truth, in this order:

1. `<planning>/PRODUCT.md` for what the app does.
2. The reference phones on `<planning>/2ndhand-planning.html`, drawn by `planning/storemap.js`, `picker.js`, `flows.js` and `friends.js`. Section 8 of the plan maps each phone to its function.
3. The design pass in this file, which changes fonts, outlines and copy on top of the phones.
4. `<planning>/IMPLEMENTATION-PLAN.md` for the build order (section 10), the folder layout (section 9) and the domain model (section 8).

The `CLAUDE.md` and `HANDOFF.md` files in the old scaffold folder are stale. They describe an older look (M PLUS Rounded, wobble filters, tag chips, a Trips tab). Don't follow them. The `AGENTS.md` block that `next dev` writes has one good instruction: read the Next docs in `node_modules/next/dist/docs/` before writing Next code, because Next 16 differs from your training data.

## Decisions already made

The calls in section 5e of the plan were confirmed with Ben on Dec 22, 2026:

- The rebuild happens in this repo (option A). The old prototype is removed in the first setup PR and stays in history.
- Supabase gets its own PR after the My stores card.
- Tailwind 4 is set up the way the installed Next docs describe (`node_modules/next/dist/docs/app/getting-started/css.md`).
- Routes: `/me` and `/setup`. There's no separate shared-link route: `/stores/[id]` shows only the public layer when nobody is signed in.
- The folder layout in section 9 of the plan.
- Sheets use the native `<dialog>` element.
- Sign-in is Google and an emailed link in v1. Apple comes later.
- The real stores from the old prototype become hand-typed sample content, with no parser.
- A demo account with seeded friends, and a scheduled GitHub Action that pings the site weekly, both in step 8.
- One rules file for agents: `AGENTS.md` keeps the Next block and points here.
- Store order on My stores: open first, then the number of picked categories that pass the fill rule, then distance, then the name.

Also settled:

- **The store map and picks.** Picking categories changes what a room's fill means. Like `deptInfo` in `storemap.js`, a room answers only for the picked categories in its department. The map never highlights, outlines, dims or otherwise marks the picked rooms. The card's words line names the pick.
- **Dark mode** is out of v1. Light looks only.
- **Trips** are out of v1.

Stop and ask Ben before you do any of these:

- change a decision in `PRODUCT.md`
- delete or replace files you didn't create
- add a paid service, or a dependency heavier than a small utility
- do anything with the Supabase project, keys or production data
- run anything that can't be undone with one revert commit

## The machine

Ben's machine is Windows. You run inside WSL, but the project's tooling must run on Windows, because installs from WSL put Linux-only binaries in `node_modules` and break the Windows build.

- Edit files through the WSL path (`/mnt/c/...`) with your normal file tools.
- Run every `node`, `npm`, `npx` and `git` command, and the PR script, through PowerShell. Never run them from bash against `/mnt/c`.

    ```
    powershell.exe -NoProfile -Command "Set-Location '<repo>'; npm test"
    ```

- Strip the `\r` from PowerShell output before you read it (`| tr -d '\r'`).
- Start the dev server in its own window so it doesn't block you, and save the process id:

    ```
    powershell.exe -NoProfile -Command "(Start-Process powershell -ArgumentList '-NoExit','-Command','Set-Location <repo>; npm run dev' -PassThru).Id"
    ```

    Wait until `http://localhost:3000` responds before you check pages. At the end of the session, stop it with `taskkill /PID <id> /T /F` so no node processes are left behind.

- Playwright starts its own server through `webServer` in its config, with `reuseExistingServer: true`.

## Git

The repo is `github.com/benjaminferreira/2ndhand`.

Ben already set this repo up the way he sets up all his personal repos, and you keep it that way:

- **Identity.** The repo's own `.git/config` sets `user.name benjaminferreira` and Ben's personal email. The global identity on this machine belongs to a different account, which must never appear on this repo. Before your first commit in a session, run `git config user.email` in the repo and stop if it doesn't print the personal address the session prompt names. Never change Git config with `--global`.
- **Remote and login.** Leave the remote as it is. Pushes go through Git Credential Manager, the same login Ben's editor uses for this repo. If a push ever opens a sign-in window or fails with a 403, stop and tell Ben. Don't try another account.
- **Line endings.** `.gitattributes` sets `* text=auto eol=lf`, so Windows Git doesn't mix CRLF into files. Keep it.
- **Default branch.** The repo's default branch is `master`. Use it as the base everywhere this file says the default branch.

Branches and commits:

- Never commit to `master`. Branch from an up-to-date `master` for each PR, and name the branch by type: `design/`, `feat/`, `fix/`, `test/` or `chore/`, for example `design/outline-tiers`.
- Make small commits, each with one logical change. Every commit should pass typecheck and lint by itself, so a reviewer can step through the history.
- Commit messages are a short lowercase subject with a type prefix (`feat: add hours editor`), a body only when the reason isn't obvious, and this trailer on every commit:

    ```
    Assisted-by: Kiro (AI coding agent)
    ```

- Don't amend or rebase commits after you push them. Never force-push, rewrite history, change commit dates or make the pacing look human. Ben wants the PR history to be the true record of how the app was built.
- Don't merge PRs or delete branches. Ben reviews and merges.
- Keep one PR open at a time, unless Ben asks for stacked PRs.

## Pull requests

The `gh` CLI can't be installed on this machine. Open PRs with `<planning>\agent\open-pr.ps1`, which calls the GitHub REST API with built-in PowerShell. It reads a fine-grained token that only covers this repo from the Windows user variable `GH_2NDHAND_TOKEN`, so Ben's other GitHub logins stay untouched. Push the branch first, write the PR body to `<planning>\agent\tmp\pr-body.md` (outside the repo, so it never gets committed), then run:

```
powershell.exe -NoProfile -Command "& '<planning>\agent\open-pr.ps1' -Title 'chore: rebuild setup' -Head 'chore/rebuild-setup' -BodyFile '<planning>\agent\tmp\pr-body.md'"
```

It prints the PR's URL. To read the CI results on a PR, run the same script with `-Checks <PR number>`. Don't edit the script without asking Ben.

Never print, echo, log or commit the token. Don't use a GitHub MCP server, because it may be signed in to a different account. If the script fails with a 401 or 403, stop and tell Ben (the token may have expired), and give him the PR title and body so he can open it by hand.

Keep each PR small enough to review in one sitting, under about 400 changed lines excluding lockfiles and generated files. Split anything bigger.

Each PR description has these sections:

- **What and why.** What changed and which `PRODUCT.md` section or plan step it implements.
- **Screens.** Screenshots at 375px and 1280px wide for every screen the PR touches. The API can't attach images, so save them to `<planning>\pr-shots\<branch-name>\` and list the file names.
- **Design check.** For UI work: the design read line, the dials, and how the PR meets the checklist in "Design" below. Name anything you chose not to follow and why.
- **Checks run.** Each command you ran and its result (lint, typecheck, unit tests with counts, Playwright, build).
- **Mutation check.** Two or three small code changes that should make the new tests fail, and whether you confirmed they do.
- **Not verified.** Anything you couldn't check, such as a real phone, iOS Safari or Supabase behavior.
- **Decisions.** Any call you made that Ben should know about.

After you open the PR, give Ben the link in chat and tell him what to look at first.

## Code

Stack: Next 16 (App Router), React 19 with the React Compiler, TypeScript strict, Tailwind 4, Supabase with row-level security. Before you install anything, check that the version is current and stable, then pin exact versions (no `^`). Run `npm audit` after each install. Read the matching guide in `node_modules/next/dist/docs/` before you write routing, data fetching, caching, `proxy.ts` or server action code, and follow its deprecation notices.

Structure:

- Use the folder layout in section 9 of the plan. Each component lives in its own file and does one job. If a file grows past about 150 lines, or a component renders more than one distinct piece of UI, split it.
- Pages in `src/app` stay thin. They fetch data and compose components, and they don't hold large blocks of markup or logic.
- Use server components by default. Add `"use client"` only to leaf components that need state, effects, the clock or browser APIs, and keep those components small.
- Read data in server components. Write data with server actions. Validate every input that crosses a trust boundary (form data, URL params, rows from Supabase) with zod, and derive the TypeScript types from the schemas.
- Pure logic goes in `src/lib/<area>/` with no React imports, so it can be unit tested on its own. Typed content (categories, slots, sample stores) goes in `src/content/`, with `as const` where it derives types.
- Don't call `new Date()` while rendering. Use the `useNow` hook on the client, or pass the time in, so server and client render the same thing.
- No `any`, and no `as` casts except right after a type guard. No `// @ts-ignore` and no disabled lint rules without a one-line reason next to them.
- Don't use `useEffect` for derived state or data fetching. Before you add `useMemo` or `useCallback`, remember the React Compiler handles memoization.
- Sheets use the native `<dialog>` element.
- Icons come from `@phosphor-icons/react`, the set the mockups already use. The store map glyph and the slot shapes are data drawings, so build them with CSS and plain markup. Don't hand-draw icons.

Style, copied from Ben's portfolio repo (read-only, for conventions):

- Tabs and double quotes, enforced by Prettier (`npm run format`). Use `export default function` for components, and `@/*` maps to `./src/*`.
- Give every prop in a props interface a short `/** */` comment. Write variants as union types mapped through a `Record<Variant, string>` class map.
- Give each component a short header comment with its name and a sentence about what it does. Give shared functions and components JSDoc in this format:

    ```tsx
    /**
     * Button with the pressable lip, used for the main action on a screen.
     *
     * @example
     * 	<Button variant="primary" onClick={save}>Save store</Button>
     */
    ```

- Other comments are short and plain, one line each. Don't write comments that narrate how the code was written or defend it.
- Use American spelling, except "grey". No em dashes in code comments, docs or UI copy. Don't use the words genuine, genuinely, arguably, honest or honestly.
- Tailwind 4 tokens go in `@theme` in `globals.css`. Use `@utility` for custom classes, and avoid long arbitrary values repeated across files.

## Tests

- Unit and component tests use Vitest, React Testing Library, `@testing-library/user-event` and `jest-dom`, on jsdom. Port the existing `node --test` files in the scaffold's `src/lib/stores/` to Vitest and keep their assertions.
- End-to-end tests use Playwright, with `@axe-core/playwright` for accessibility. Write one Playwright spec per user flow (add a store, filter My stores, rate a category, the visit card and so on). Async server components can't be rendered in React Testing Library, so cover them with Playwright.
- Query by role and label, the way a user finds things. Use `data-testid` only when nothing else works.
- Expected values come from the inputs or the spec, never from running the code and pasting its output.
- For `src/lib/storeMap/fill.ts` and the store ordering, run every sample store through the rules, not only hand-picked cases.
- After writing tests, make two or three small code changes that should break them (flip a comparison, drop a case), confirm the tests fail, then undo the changes. Report this in the PR.
- Keep the package scripts `lint`, `typecheck`, `test`, `test:e2e` and `build` working.

## CI

`.github/workflows/ci.yml` comes with the test setup PR. On every pull request it runs `npm ci`, lint, typecheck, unit tests, `npm run build` and the Playwright suite against the sample data. Pin the action versions. Don't put secrets in the workflow. Once Supabase exists, the e2e tests still run on sample data, so CI never needs the keys.

## Definition of done

A PR is ready for Ben only when all of these hold:

- Lint, typecheck, unit tests, Playwright and `npm run build` pass on Windows, and CI passes on the PR.
- axe reports 0 violations on every screen the PR touches.
- A keyboard-only pass works: Tab order makes sense, the focus ring is visible, sheets trap focus and Escape closes them.
- Touch targets are at least 44 by 44px on the phone layout.
- The screens work with `prefers-reduced-motion: reduce` (no wiggle).
- The browser console shows no hydration warnings or errors.
- Every new data view has empty, loading and error states, even if they're simple.
- Screenshots at 375px and 1280px are saved and listed in the PR.
- The design checklist below is met, or the PR says why not.
- The README's "How this was built" section is still accurate (see "Attribution").

## Design

Apply the anti-slop design rules in your steering files (`anti-slop-design/project_rules.md`) yourself on every UI PR. They load into your context automatically. Ben doesn't run a separate design review, so the PR's "Design check" section is the only record of how you applied them.

The design read for this project:

> Reading this as: a phone-first personal web app for one main user and her friends, with a playful, rounded Bubble language, leaning toward Tailwind 4 tokens, CSS-only shapes and almost no motion.

The dials are DESIGN_VARIANCE 4, MOTION_INTENSITY 2 and VISUAL_DENSITY 5. A few anti-slop rules don't apply here:

- The hero and landing page rules don't apply, because this is an app with no marketing pages.
- Dark mode is out of v1, so the mandatory dark mode rule is skipped.
- The palette includes plum and lilac on purpose. That isn't the banned AI-purple glow, so keep it, and never add purple gradients or glows.

Reference phones on the planning page:

- **Store card and store map glyph:** the My stores phone in the store map section, under "What are you looking for?". Ignore its chip row, because the option B grid replaced it.
- **Category picker grid:** the "Option B, decided" phone in the picker section.

Keep these from the current look, which Ben likes. This is a polish pass, not a redesign:

- The Bubble theme with the Sky palette, from `planning/themes.css` lines 25 to 67: plum ink `#3E2A4A`, soft ink `#5E4A6B`, page `#FFF9EA`, sky `#BFE3F5`, a pink primary and a lemon secondary.
- The 26px card radius, pill chips and the 4px button lip that sinks on press.
- A wiggle on tap as the only motion, turned off under reduced motion.
- Shapes made from CSS geometry (`corner-shape` with a plain rounded fallback, `clip-path`, masks). No SVG wobble filters.

The first design PR changes these:

**Button font bug.** On the planning page, `<button>` elements render in Arial, because browsers don't pass the page font to form controls. Add `button, input, select, textarea { font: inherit; }` to the base styles.

**Fonts.** Fredoka is the default "friendly rounded" font and reads as generic, while Figtree is fine for body text. Render one store card and the store page header in each of these pairings, side by side, on a comparison page in the planning folder:

1. Bricolage Grotesque for headings and Figtree for body text (Ben's first choice to try)
2. Gabarito for headings and Onest for body text
3. Fredoka only for the 2ndhand wordmark, with Bricolage Grotesque for headings and Figtree for body text

Save the comparison to `pr-shots`, ask Ben to pick one (he may show the main user first), and load the chosen pair with `next/font/google`. Don't build more screens until he picks.

**Outline tiers.** The planning page has 597 elements with 2px borders, 116 with 3px and 8 with 1px, so everything looks equally heavy. Use these tiers:

| Element                     | Outline                                                |
| --------------------------- | ------------------------------------------------------ |
| Primary button              | 3px plum, plus the 4px lip                             |
| Secondary button            | 1.5px plum, no lip                                     |
| Card and sheet              | 1.5px plum at about 60% opacity                        |
| Chip, not selected          | No border, tinted fill                                 |
| Chip, selected              | 1.5px plum with the selected fill and a check          |
| Love it, It's fine, Skip it | No border. The selected option is filled               |
| Store map rooms             | No outline, fill only. The map's outer edge may be 1px |
| Dividers                    | 1px plum at about 15% opacity, or the wave divider     |

Put these widths and opacities in tokens (for example `--border-strong`, `--border-card`, `--border-hair`) so nothing hardcodes a width.

**Copy.** There's too much text. The store page phone has 374 words with the sample data, and most other screens have 40 to 150. Aim for under 200 words on the store page with the same data. Rules:

- One fact per line, said once. Don't put instructions on screens. Teach things with a one-time hint, or let the tap sheet explain them.
- Don't repeat the three rating buttons on every category row. Show a small three-part count bar on each row, and open the Love it, It's fine and Skip it control when she taps a row or a single "Rate" button.
- Don't show internal words like "Filled" or "Mixed reviews" as labels. The tap sheet can explain why a room is empty.

Rewrites to start from:

| Now                                                                          | Instead                                                           |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| "Closest first. Tap a store map, or the row of icons, to see what it means." | Remove it. Use a one-time hint on first run                       |
| "Until 7 PM" plus "Closes in 2 hr 30 min."                                   | "Open till 7, 2 hr 30 min left"                                   |
| "Today 10 AM to 6 PM. Hours checked by Maya 3 weeks ago."                    | "10 AM to 6 PM today, checked 3 weeks ago"                        |
| "No ratings yet." repeated on every new card                                 | Show it once on the card's map tap sheet, and keep the card quiet |
| "Stores are sorted by how far they are from here. Only you see it."          | "Used to sort stores by distance. Only you see it."               |
| "Asks your phone once, then saves it as home"                                | Remove it                                                         |

Copy is plain, specific and in sentence case. No puns, filler slogans or "Oops". An error says what happened and how to fix it. An action keeps the same name across a flow.

Never use any of these:

- Emoji, anywhere, including UI, copy, docs and commit messages.
- Gradients, glass, glows, soft generic drop shadows, or offset edges and side stripes on cards.
- Bounce or elastic easing, fade-in on scroll, or motion that isn't a response to a tap.
- Pure black or pure white, or grey text on colored fills.
- Color as the only signal. Say status in words, and name friends and categories in text.
- Faded colors or dashed lines to show state. The dashed focus ring is the one allowed dashed line.
- Pieces of the old look: wobble filters, M PLUS Rounded, tag chips on cards, a Trips tab.

## Checking screens in the browser

Use the Chrome DevTools MCP tools only on `http://localhost:3000`. Open your own page with `new_page`, don't touch Ben's other tabs, and close your page when you're done. If you emulate a viewport, do it on your own page only. Compare each screen against its reference phone on the planning page, and take the PR screenshots from your page.

## Attribution

The README has a "How this was built" section. It says that Ben designed the product and the look, made the product decisions and reviewed and merged every PR, and that an AI coding agent (Kiro) wrote most of the code in the PRs under his direction, following these rules. Update it if that changes. The `Assisted-by` trailer on each commit and the PR history are the detailed record.

## Each PR, step by step

1. Name the plan step and the `PRODUCT.md` section the PR covers, and read the matching reference phone.
2. Post a short plan in chat: the files you'll touch and, for UI work, the design read. Go ahead unless the plan touches something in the stop-and-ask list above.
3. Create the branch, then write the logic and its tests first, followed by the components.
4. Run lint, typecheck, unit tests, Playwright and the build through PowerShell.
5. Check each screen in the browser at 375px and 1280px, fix what's off, and save the screenshots.
6. Go through the anti-slop pre-flight checklist and the definition of done.
7. Commit in small steps, push, and open the PR with the full description.
8. Send Ben the link, then stop and wait for his review before you start the next PR.

When a build step forces a product decision, ask Ben. Once he decides, record the decision in `PRODUCT.md`.
