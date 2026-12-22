import { cp, mkdir, rm } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const output = new URL("dist/", root);

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const path of ["index.html", "styles.css", "script.js", "robots.txt", "sitemap.xml", "contact-me", "fonts"]) {
  await cp(new URL(path, root), new URL(path, output), { recursive: true });
}

await cp(new URL("web/landing/dist/", root), new URL("sharely/", output), { recursive: true });
await cp(new URL("web/landing/dist/alter-ai/", root), new URL("alter-ai/", output), { recursive: true });

console.log("Built portfolio, Sharely landing page, and Alter static app in dist/");
