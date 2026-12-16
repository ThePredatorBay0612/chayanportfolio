// Turns the built site into plain static files in site/, so any static host
// (Vercel, Netlify) can serve it without building anything.
// Run with: pnpm run export   (builds first, then writes site/)
// It renders "/" and every page linked from it under /work/.
import { cp, mkdir, rm, writeFile } from "node:fs/promises";

const SITE_URL = process.env.SITE_URL ?? "https://chayan-portfolio-lovat.vercel.app";
const root = new URL("../", import.meta.url);
const out = new URL("site/", root);
const host = new URL(SITE_URL).host;
const { default: worker } = await import(new URL("dist/server/index.js", root).href);

const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
const ctx = { waitUntil() {}, passThroughOnException() {} };
const get = (path, extra = {}) => worker.fetch(new Request(`${SITE_URL}${path}`, { headers: { accept: "text/html", host, "x-forwarded-host": host, "x-forwarded-proto": "https", ...extra } }), env, ctx);

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(new URL("dist/client/", root), out, { recursive: true });
for (const f of ["_headers", ".assetsignore", ".vite"]) await rm(new URL(f, out), { recursive: true, force: true });

const pages = ["/"];
for (let i = 0; i < pages.length; i++) {
  const path = pages[i];
  const res = await get(path);
  if (res.status !== 200) throw new Error(`Render of ${path} failed with status ${res.status}`);
  const html = await res.text();
  for (const m of html.matchAll(/href="(\/work\/[a-z0-9-]+)"/g)) if (!pages.includes(m[1])) pages.push(m[1]);
  // "/" becomes index.html, "/work/x" becomes work/x.html (served at /work/x).
  const file = path === "/" ? "index.html" : `${path.slice(1)}.html`;
  await mkdir(new URL(file.split("/").slice(0, -1).join("/") + "/", out), { recursive: true });
  await writeFile(new URL(file, out), html);
  // Data the browser's router may ask for after load.
  const rsc = await get(`${path === "/" ? "" : path}/.rsc?_rsc`, { RSC: "1" });
  if (rsc.status === 200 && path === "/") await writeFile(new URL(".rsc", out), Buffer.from(await rsc.arrayBuffer()));
}
console.log(`Wrote ${pages.length} pages to site/ for ${SITE_URL}`);
