# arafatsunny.com — Personal Portfolio

Digital Marketing Specialist & Paid Media Buyer portfolio, built for job applications.

## Stack
Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Resend (contact form)
Deployed on Cloudflare Workers via the OpenNext adapter.

## Local development

```bash
npm install
cp .env.example .env.local   # then fill in your real Resend API key
npm run dev
```

Visit http://localhost:3000

## Deploy to Cloudflare

1. Push this repo to GitHub (see commands below).
2. Install Wrangler and log in: `npx wrangler login`
3. Add your Resend key as a Cloudflare secret (do NOT put it in wrangler.toml):
   ```bash
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put CONTACT_TO_EMAIL
   ```
4. Build and deploy:
   ```bash
   npm run cf:build
   npm run cf:deploy
   ```
5. In the Cloudflare dashboard, connect your GitHub repo under Workers & Pages for automatic deploys on every push (recommended), or keep deploying manually with the command above.
6. Point your `arafatsunny.com` domain to the Worker under Workers & Pages → your project → Custom Domains.

## Auto-deploy on every push (recommended — set up once)

This repo includes `.github/workflows/deploy.yml`, which builds and deploys to Cloudflare
automatically every time you push to `main`. No token ever goes through chat — GitHub
stores everything encrypted as repo secrets, and the workflow runs on GitHub's own servers.

**One-time setup (5 minutes):**

1. Push this repo to GitHub (commands below).
2. Get a Cloudflare API token: Cloudflare dashboard → My Profile → API Tokens → Create Token →
   use the "Edit Cloudflare Workers" template → copy the token.
3. Get your Cloudflare Account ID: Cloudflare dashboard → Workers & Pages → right sidebar.
4. In your GitHub repo: Settings → Secrets and variables → Actions → New repository secret.
   Add these four:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
5. Push anything to `main` — the Actions tab will show the deploy running, and the site
   goes live automatically a minute or two later.

After this one-time setup, every future push just works — you (or Claude Code) push code,
GitHub Actions builds and deploys it, done.

## Manual deploy (without GitHub Actions)

## Push this project to GitHub yourself

Run these on your own machine (never paste tokens into a chat):

```bash
cd arafatsunny-portfolio
git init
git add .
git commit -m "Initial commit: arafatsunny.com portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

When Git asks for a password over HTTPS, paste your personal access token there (in your terminal, not in any chat) — or set up the GitHub CLI (`gh auth login`) / SSH keys instead, which is safer long-term.

## Admin panel (arafatsunny.com/admin)

Add designs, videos, projects/case studies, testimonials and the CV from the browser — no code needed.
Saved items go live immediately. Items in `src/data/*.ts` still show too (they are edited in code).

**Setup (one time):**
1. Database — already done: D1 database `arafatsunny-portfolio` is bound as `DB` in `wrangler.toml`.
   Tables are created automatically.
2. Password — Cloudflare dashboard → Workers & Pages → `arafatsunny-portfolio` → Settings →
   Variables and Secrets → Add → type **Secret**, name `ADMIN_PASSWORD`, value = a long password only you know.
   (Changing it later signs everyone out.)
3. File uploads — Cloudflare dashboard → R2 → enable R2 (free tier; needs a payment method on file) →
   Create bucket `arafatsunny-portfolio-media`. Then uncomment the `[[r2_buckets]]` lines in `wrangler.toml` and push.
   Until then, uploads are off but text items and YouTube videos work.

**Security:** password-only login with a signed, HttpOnly, SameSite=Strict cookie (7 days), same-origin check on
every change, and a 15-minute lock after 8 wrong passwords from one IP. Uploads are checked by file content
(JPG/PNG/WebP/GIF images, PDF for the CV; max 15 MB). For extra protection you can also put `/admin*` behind
Cloudflare Access (Zero Trust → Access → Applications).

## Adding your own content

All site content lives in typed data files — edit, commit, push, and it deploys.

| What | File | Notes |
|---|---|---|
| Projects / case studies | Admin panel, or `src/data/work.ts` → `projects` | Add `caseStudy` to get a `/portfolio/<slug>` page. Add `image: "/work/<file>.jpg"` for a real screenshot. |
| Graphics design gallery | Admin panel, or `src/data/work.ts` → `designs` | Put images in `public/designs/`. Section stays hidden while empty. |
| Videos | Admin panel, or `src/data/work.ts` → `videos` | YouTube or Google Drive IDs. Section stays hidden while empty. |
| Testimonials | Admin panel, or `src/data/testimonials.ts` | Section stays hidden while empty. |
| Experience, education, certifications, tools | `src/data/profile.ts` | |
| Services | `src/data/services.ts` | |
| CV download | Admin panel, or `public/cv/arafat-sunny-cv.pdf` | The "Download CV" button appears automatically once this file exists. |
| Google Tag Manager | `.env.production` → `NEXT_PUBLIC_GTM_ID` | e.g. `GTM-XXXXXXX`; empty = off. |
| Colours | `src/app/globals.css` (`:root` tokens) | Navy / indigo / lime / off-white. |

Note: `cf:build` passes `--dangerouslyUseUnsupportedNextVersion` because the OpenNext adapter
now refuses Next.js 15 by date. Upgrading Next.js removes the need for this flag.
