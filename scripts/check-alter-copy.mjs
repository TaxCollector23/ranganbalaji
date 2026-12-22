import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const guide = await readFile(
  new URL("../web/landing/public/alter-ai/llms.txt", import.meta.url),
  "utf8",
);
const research = guide.split("## Research 001: name preference")[1]?.split("\n## ")[0];

assert.ok(research, "Research 001 section is present in the public Alter guide.");
assert.match(research, /selected from 12 candidate heads/i);
assert.match(research, /group-level summaries rather than prompt-level effects/i);
assert.match(research, /no multiple-comparison correction/i);
assert.match(guide, /model files remain on the user's device/i);
assert.match(guide, /Optional remote MCP use sends bounded requests and results/i);

console.log("Alter public-copy boundaries verified.");
