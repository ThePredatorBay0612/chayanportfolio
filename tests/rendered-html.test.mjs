import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the portfolio page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>Chayan D\. \| Go-to-market, product, growth and sales<\/title>/);
  for (const text of ["What role are you hiring for?", "Opening Singapore from one side comment", "Taking Collect to market", "Experience", "c.mba2027@ivey.ca"]) {
    assert.ok(html.includes(text), `missing: ${text}`);
  }
});

test("follows the claim rules", async () => {
  const html = await (await render()).text();
  // Numbers removed because they are not in the master career record.
  for (const banned of ["3.9M", "98%", "10+ US", "Spell Bee", "Chayan_Resume.pdf"]) {
    assert.ok(!html.includes(banned), `should not contain: ${banned}`);
  }
  await assert.rejects(access(new URL("../public/Chayan_Resume.pdf", import.meta.url)));
});

test("static export in site/ is up to date", async () => {
  const { readFile, readdir } = await import("node:fs/promises");
  const html = await readFile(new URL("../site/index.html", import.meta.url), "utf8");
  assert.match(html, /What role are you hiring for\?/);
  // Every script the build produced must be in site/, or the live page breaks.
  const built = (await readdir(new URL("../dist/client/assets/", import.meta.url))).filter((f) => f.endsWith(".js"));
  const exported = await readdir(new URL("../site/assets/", import.meta.url));
  for (const f of built) assert.ok(exported.includes(f), `site/ is stale, run pnpm run export (missing ${f})`);
});
