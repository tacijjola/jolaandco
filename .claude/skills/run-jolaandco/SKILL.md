---
name: run-jolaandco
description: Run, start, build and screenshot jolaandco.com (Jola's CV and portfolio site). Use when asked to preview the site locally, check a homepage, portfolio or case-study change in a real browser, test the production build, or take desktop and mobile screenshots.
---

jolaandco.com is a Create React App homepage (`src/App.js`, Tailwind) plus
hand-written static pages in `public/` (`portfolio.html`, `services.html`,
`transition-monitor.html`, `ev-charging.html`) and the CV PDF. An agent runs the CRA
dev server and drives headless Chromium with
`.claude/skills/run-jolaandco/driver.mjs` (Playwright, one command per line on stdin).

All paths are relative to the repo root.

## Prerequisites

Node 18+ (tested on 22) and Playwright with Chromium. In the Claude cloud
container both are already there (`require('playwright')` resolves through
`NODE_PATH`). On a clean machine:

```bash
npm i -g playwright && npx playwright install chromium
```

## Setup

```bash
npm ci --no-audit --no-fund     # ~15 s, 1294 packages; deprecation warnings are normal
```

## Run (agent path)

Start the dev server and wait for it (first compile takes ~10-20 s):

```bash
lsof -ti:3000 -sTCP:LISTEN | xargs -r kill
(BROWSER=none PORT=3000 npm start > /tmp/jola-dev.log 2>&1 &)
timeout 120 bash -c 'until curl -sf http://localhost:3000 >/dev/null; do sleep 1; done'
```

Drive it. This is the smoke flow that was run and passes (exit 0):

```bash
node .claude/skills/run-jolaandco/driver.mjs --out /tmp/shots/jola <<'EOF'
nav /
wait #root header
text #top h2
shot home
click a[href="#projects"]
shot projects
nav portfolio.html
wait h1
text h1
shot portfolio full
nav transition-monitor.html
wait h1
text h1
viewport 390 844
nav /
wait #root header
shot home-mobile
eval [...document.querySelectorAll('a[href$="Jola-Tacij-CV.pdf"]')].length
errors TUNNEL_CONNECTION_FAILED
EOF
```

Screenshots land in `/tmp/shots/jola/` (default `/tmp/shots`). Open them with the
Read tool and look. For one-liners, split commands with ` ;; `:

```bash
node .claude/skills/run-jolaandco/driver.mjs 'nav portfolio.html ;; wait h1 ;; text h1'
```

| command | what it does |
|---|---|
| `nav <path>` | open `http://localhost:3000/<path>` (or a full URL); prints final URL + title |
| `wait <sel>` / `click <sel>` / `fill <sel> <text>` / `press <key>` | Playwright locator actions, 15 s timeout |
| `text <sel>` / `count <sel>` / `eval <js>` | print innerText / match count / JSON result |
| `scroll <y\|bottom>` / `viewport <w> <h>` / `sleep <ms>` | layout and timing (390x844 = phone) |
| `shot <name> [full]` | PNG to `--out`; `full` = whole page |
| `errors [ignore-regex]` | print console errors, page errors, failed or 4xx/5xx requests; exit 1 if any remain |

`--base <url>` points the driver at another server. The first failing command prints `FAIL` and exits 1.

Stop: `lsof -ti:3000 -sTCP:LISTEN | xargs -r kill`

## Production build (closest to what Vercel serves)

```bash
npm run build                                   # writes build/ (gitignored)
lsof -ti:5000 -sTCP:LISTEN | xargs -r kill
(npx -y serve build -l 5000 > /tmp/jola-build.log 2>&1 &)
timeout 60 bash -c 'until curl -sf http://localhost:5000 >/dev/null; do sleep 1; done'
node .claude/skills/run-jolaandco/driver.mjs --base http://localhost:5000 'nav portfolio ;; wait h1 ;; text h1 ;; errors TUNNEL_CONNECTION_FAILED'
```

`serve` maps `/portfolio` to `portfolio.html`, like `"cleanUrls": true` in `vercel.json`.

## Run (human path)

`npm start` opens http://localhost:3000 in a browser and reloads on save. Ctrl-C to stop. Deploys happen by pushing `main` (see `DEPLOY.md`); never push there without Jola's yes.

## Test

There is no working unit test. `CI=true npx react-scripts test --watchAll=false`
fails with `Cannot find module '@testing-library/jest-dom'`, and
`src/App.test.js` is CRA boilerplate looking for "learn react". Use the driver flow as the check.

## Gotchas

- **Clean URLs only work on the build.** The dev server answers any unknown path
  (`/portfolio`, `/nope`) with 200 and the React homepage. Use `portfolio.html` on
  port 3000; `/portfolio` is fine on the `serve build` server and on the live site.
- **Two kinds of page.** Homepage edits go in `src/App.js` (hot-reloads). Static pages
  in `public/*.html` are served as-is, with their own inline styles. The `<title>` and meta
  of the homepage come from `public/index.html`, not `App.js`.
- **Outbound requests are blocked in the cloud container.** Google Tag Manager and a
  YouTube thumbnail on `portfolio.html` fail with `net::ERR_TUNNEL_CONNECTION_FAILED`.
  That is the sandbox, not the site, so pass `TUNNEL_CONNECTION_FAILED` to `errors`.
  Chrome's matching `Failed to load resource` console lines carry the same text, so one regex drops both.
- **Desktop nav is hidden below 768 px** (`hidden md:flex`); on the phone viewport only the
  "View CV" button shows. `click a[href="#projects"]` fails there.

## Troubleshooting

- **`Cannot find package 'playwright' imported from .../driver.mjs`**: a bare ESM
  `import` ignores `NODE_PATH`. The driver loads Playwright with `createRequire`, which
  does honour it. On a new machine, install Playwright globally (see Prerequisites).
- **`Something is already running on port 3000.`** in `/tmp/jola-dev.log` and the
  new server exits: an old one still holds the port. The `curl` loop then passes
  against the old server, which may serve stale code. Run the `lsof ... | xargs -r kill` line first.
- **`browserType.launch: Executable doesn't exist at /root/.cache/ms-playwright/...`**:
  `PLAYWRIGHT_BROWSERS_PATH` is unset (the cloud container sets it to `/opt/pw-browsers`;
  a stripped env like `env -i` loses it). Export it again, or on your own machine run
  `npx playwright install chromium`.
