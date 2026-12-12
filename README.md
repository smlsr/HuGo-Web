# HuGo Web (`hugo.smldev.net`)

Marketing, interactive product showcase, documentation, and ecosystem portal for **HuGo** — linking directly to the live HuGo service at **`https://hugoai.smldev.net`**. Built for **Cloudflare Pages**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Outputs a static Cloudflare Pages-ready bundle into `dist/`, including:
- `public/_redirects` (`/* /index.html 200` SPA fallback routing)
- `public/_headers` (production security & immutable asset caching headers)
- `wrangler.toml` (`pages_build_output_dir = "dist"`)

## Deploying to Cloudflare Pages

1. Connect this repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
2. Set:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** `20` or `22` (or `24`)
3. Attach custom domain **`hugo.smldev.net`**.
4. Configure optional Environment Variables whenever your live Health or Sign-Up URLs are ready (see `src/config/site.ts`):
   - `VITE_APP_URL` (default: `https://hugoai.smldev.net`)
   - `VITE_LOGIN_URL` (default: `https://hugoai.smldev.net/login`)
   - `VITE_HEALTH_API_URL` (optional JSON endpoint for live `/health` polling, e.g. `https://hugoai.smldev.net/api/v1/healthz?all=true`)
   - `VITE_HEALTH_EXTERNAL_URL` (optional external status page button URL)
   - `VITE_SIGNUP_EXTERNAL_URL` (optional external signup redirect URL)

## Versioning (`VERSION`)

The canonical site version lives in [`VERSION`](./VERSION) in `x.y.z` format and is stamped into the app automatically at build time (`vite.config.ts`):

- **Standard update (`z` increment):** `npm run version:bump` (`x.y.z` → `x.y.(z+1)`)
- **Increase build (`y` increment, reset `z` to `0`):** `npm run version:build` (`x.y.z` → `x.(y+1).0`)

## Extending Plugins & Skills

To add new plugins or multi-file skills over time, append entries to `PLUGINS_CATALOG` or `SKILLS_CATALOG` in `src/data/plugins.ts`.
