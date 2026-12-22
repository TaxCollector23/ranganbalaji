# Public Head 10 and privacy copy

The public Alter product guide now states that Head 10 was selected from 12 candidate heads, that the checked-in Research 001 report contains group-level summaries rather than prompt-level effects, and that the reported comparisons have no multiple-comparison correction. It also states that selected model files remain on the user's device and that optional remote MCP requests/results are sent to the configured service.

Verification for this change:

- `npm run test:alter-copy` — passed; verifies the 12-candidate qualifier, group-level-only data boundary, no-correction caveat, local file privacy wording, and configured MCP data boundary.
- `npm ci --prefix web/landing` — passed; 76 packages audited, zero vulnerabilities. npm warned that `fsevents@2.3.3` install scripts were not approved.
- `npm run build --prefix web/landing` — passed; TypeScript project build and Vite 8.4.4 production build.
- `node scripts/build-static.mjs` — passed; copied the public guide into `dist/alter-ai/llms.txt`, where the new copy is present.
- `git diff --check` — passed.

The built Landing bundle still contains the old “No cloud upload” phrase until it is refreshed from the Aule-Labs/alter source worktree. This branch does not modify minified bundle JavaScript directly. No deployment or PR has been created by this change.
