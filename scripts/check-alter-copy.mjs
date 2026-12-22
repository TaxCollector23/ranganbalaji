import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const guide = await readFile(
  new URL("../web/landing/public/alter-ai/llms.txt", import.meta.url),
  "utf8",
);
const research = guide.split("## Research 001: name preference")[1]?.split("\n## ")[0];

assert.ok(research, "Research 001 section is present in the public Alter guide.");
assert.match(research, /selected from 12 candidate heads/i);
assert.match(research, /group-level summaries are retained; prompt-level outcome values are not\s+available/i);
assert.match(research, /no\s+multiple-comparison correction/i);
assert.match(guide, /Model\s+files\s+stay on the user's device;\s+they are not uploaded/i);
assert.match(guide, /Optional MCP is a separate\s+configured service boundary that can receive bounded requests and results/i);

process.stdout.write("Alter public-copy boundaries checked.\n");
