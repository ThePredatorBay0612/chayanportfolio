# Chayan portfolio

Personal portfolio site (vinext / React, deployable to Cloudflare Workers).

- Content lives in `app/data.ts`. Every fact comes from the master career record; follow its claim rules when editing.
- Layout is in `app/Portfolio.tsx`, styles in `app/globals.css`.
- Visitors can pick a role lens; share tailored links such as `/#for-product`, `/#for-marketing`, `/#for-growth`, `/#for-sales`, `/#for-strategy`.

```bash
pnpm install
pnpm dev      # local preview
pnpm test     # build and check the page
pnpm run export   # rebuild the ready-made files in site/ (run before every commit)
```

## Hosting

The live site is the plain files in `site/`. Vercel (`vercel.json`) and Netlify (`netlify.toml`) are set up to serve that folder with no build step. After any change, run `pnpm run export`, commit and push to `main`; the host updates automatically. Live at https://www.justchayan.com (justchayan.com redirects there). Set `SITE_URL` when exporting if the address changes, so link previews point to the right place.
