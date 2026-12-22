# Public Alter bundle update

Date: 2026-12-22

The static Alter app bundle and `llms.txt` were refreshed from
Aule-Labs/alter source commit `81560d8dcf886bbff028585897108009ae912068`.
The source tree was released through Alter PR #20, merge commit
`af3e7f322196331e8edec21fdd15c3b5ba1e8c67`; the merged Git tree matches the
tested source tree used for this bundle.
The public guide states that Head 10 was selected from 12 candidates, only
group-level Research 001 summaries remain, no multiple-comparison correction
was applied, and selected model files stay on the user's device. It also
  distinguishes remote metadata inspection, browser Dense v1, native GPT-2, and
  synthetic fixture parity. The family claim is tied in the public guide to
  PR #9 source commit `61950945224896f67896d820d9b76c5707de134a`, CI run
  `51127354079`, and 184/184 native tests (24 family fixtures).

## Local verification

- `npm ci --prefix web/landing` — passed; 75 packages installed, 76 audited,
  zero vulnerabilities. npm reported that the `fsevents` install script was
  not approved.
- `npm run build --prefix web/landing` — passed; TypeScript and Vite 8.4.4
  production build.
- `node scripts/build-static.mjs` — passed; copied the updated app to
  `dist/alter-ai/`.
- `npm run test:alter-copy` — passed; checks candidate selection, missing
  prompt-level outcomes, correction caveat, on-device files, and MCP boundary.
- Local static routes `/robots.txt`, `/sitemap.xml`, `/alter-ai/`,
  `/alter-ai/workbench/`, and `/alter-ai/llms.txt` returned HTTP 200. The three
  named bot user agents received HTTP 200 for `/robots.txt`.
- The Alter Playwright/axe matrix against the local static build passed 12
  route/viewport cases at 320, 375, 768, 1024, 1280, and 1920px. It reported no
  WCAG 2.0/2.1 A/AA violations, horizontal overflow, clipped controls, page
  errors, or external requests. Chromium had no WebGPU adapter, so the device
  probe and fixed benchmark correctly reported unavailable.
- `git diff --check` — passed.

The Vercel preview and its route, `robots.txt`, sitemap, `llms.txt`, and
Playwright/axe checks remain pending for this branch.
