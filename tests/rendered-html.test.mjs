import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the portfolio page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>Chayan \| The Atlas: go-to-market, product, growth and sales<\/title>/);
  for (const text of ["What are you hiring for?", "I keep ending up in", "Field notes", "Canadian Marketing Association", "Opening a new country from one side comment", "Taking a payments app to 1,500+ merchants", "The route so far", "c.mba2027@ivey.ca"]) {
    assert.ok(html.includes(text), `missing: ${text}`);
  }
});

test("follows the claim rules", async () => {
  const html = await (await render()).text();
  // Numbers removed because they are not in the master career record.
  for (const banned of ["3.9M", "98%", "10+ US", "Chayan_Resume.pdf", "226) 977", "visa", "Chayan D."]) {
    assert.ok(!html.includes(banned), `should not contain: ${banned}`);
  }
  assert.ok(!/\u2014/.test(html.replace(/<script[\s\S]*?<\/script>/g, "")), "no em dashes in copy");
  await assert.rejects(access(new URL("../public/Chayan_Resume.pdf", import.meta.url)));
});

test("renders every expedition page", async () => {
  const home = await (await render()).text();
  const slugs = [...new Set([...home.matchAll(/href="\/work\/([a-z0-9-]+)"/g)].map((m) => m[1]))];
  assert.ok(slugs.length >= 9, `expected 9 expeditions, found ${slugs.length}`);
  for (const slug of slugs) {
    const res = await render(`/work/${slug}`);
    assert.equal(res.status, 200, `/work/${slug}`);
  }
});

test("static export in site/ is up to date", async () => {
  const { readFile, readdir } = await import("node:fs/promises");
  const html = await readFile(new URL("../site/index.html", import.meta.url), "utf8");
  assert.match(html, /What are you hiring for\?/);
  // Every script the build produced must be in site/, or the live page breaks.
  const built = (await readdir(new URL("../dist/client/assets/", import.meta.url))).filter((f) => f.endsWith(".js"));
  const exported = await readdir(new URL("../site/assets/", import.meta.url));
  for (const f of built) assert.ok(exported.includes(f), `site/ is stale, run pnpm run export (missing ${f})`);
});
