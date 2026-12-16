// Turns the built site into plain static files in site/, so any static host
// (Vercel, Netlify) can serve it without building anything.
// Run with: pnpm run export   (builds first, then writes site/)
import { cp, mkdir, rm, writeFile } from "node:fs/promises";

const SITE_URL = process.env.SITE_URL ?? "https://chayan-portfolio-lovat.vercel.app";
const root = new URL("../", import.meta.url);
const out = new URL("site/", root);

const { default: worker } = await import(new URL("dist/server/index.js", root).href);
const host = new URL(SITE_URL).host;
const response = await worker.fetch(
  new Request(`${SITE_URL}/`, { headers: { accept: "text/html", host, "x-forwarded-host": host, "x-forwarded-proto": "https" } }),
  { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
  { waitUntil() {}, passThroughOnException() {} },
);
if (response.status !== 200) throw new Error(`Render failed with status ${response.status}`);
const html = await response.text();

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(new URL("dist/client/", root), out, { recursive: true });
for (const f of ["_headers", ".assetsignore", ".vite"]) await rm(new URL(f, out), { recursive: true, force: true });
await writeFile(new URL("index.html", out), html);
// Data the browser's router may ask for after load.
const rsc = await worker.fetch(
  new Request(`${SITE_URL}/.rsc?_rsc`, { headers: { RSC: "1", host, "x-forwarded-host": host, "x-forwarded-proto": "https" } }),
  { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
  { waitUntil() {}, passThroughOnException() {} },
);
if (rsc.status === 200) await writeFile(new URL(".rsc", out), Buffer.from(await rsc.arrayBuffer()));
console.log(`Wrote site/ for ${SITE_URL}`);
