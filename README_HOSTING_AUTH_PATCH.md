Summary of fixes

1) SPA routing on hosts (white screen, 404s)
- Added public/_redirects with: `/* /index.html 200` to enable client-side routing on Netlify, Cloudflare Pages, and similar static hosts.
- Added vercel.json with universal rewrite to /index.html so routes like /admin and /tests resolve correctly on Vercel.

2) Admin auth bypass (local)
- Changed admin auth persistence from localStorage to sessionStorage in src/hooks/useCustomAdminAuth.ts. This enforces a fresh sign‑in each browser session and prevents permanent bypass after one successful login.
- No business logic or UI changes; only storage scope adjusted.

What changed (files)
- src/hooks/useCustomAdminAuth.ts: localStorage -> sessionStorage for token read/write/removal.
- public/_redirects: new file with SPA fallback rule.
- vercel.json: new file with SPA rewrites.

Why
- Static hosts serve deep links directly and return 404 without SPA fallback; rewrites ensure the app bootstraps for all paths, fixing white screens/404s.
- Persistent localStorage token caused admin panel to remain unlocked locally; sessionStorage scopes auth to the current browser session, requiring credentials again on new sessions and across reloads.

Verification steps (A/B from request)
A. Local prod build
- npm ci
- npm run build (outputs dist/)
- npm run preview (serves dist/)
- Visit routes: /, /tests, /admin, /admin/auth — all should load without white screen.

B. Hosting checks
- Netlify/Cloudflare: Ensure publish directory is dist/ and that public/_redirects is included in deploy artifact.
- Vercel: vercel.json present; Vercel will rewrite all paths to /index.html so /admin and quick-action links work.

Notes
- No DB/schema changes.
- If you deploy under a subpath, set Vite base accordingly; otherwise defaults work for root deployments.
