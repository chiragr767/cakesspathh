# Cakespath

Weekend dessert site for Cakespath (Davangere, Karnataka). Next.js 14 + TypeScript + Tailwind.

## What's already wired up

- WhatsApp number: `919916322955` (from `.env.local`)
- UPI ID for the Pay button: `9916322955@ibl`
- Edit-mode password: set in `.env.local` — **do not commit this file**
- Product photos: your real tiramisu and tres leches photos, in `public/images/`

## Deploy to Vercel today (get your live URL)

1. **Create a GitHub repo and push this folder**
   - Easiest: go to github.com → New repository → name it `cakespath` → create it empty.
   - Then from this folder:
     ```
     git init
     git add .
     git commit -m "Cakespath v1"
     git branch -M main
     git remote add origin https://github.com/<your-username>/cakespath.git
     git push -u origin main
     ```
   - `.env.local` is excluded automatically by `.gitignore` — your real WhatsApp
     number, UPI ID, and password will NOT be pushed to GitHub. Good.

2. **Import into Vercel**
   - Go to vercel.com → sign in with GitHub → "Add New" → "Project" → pick the
     `cakespath` repo → Deploy (defaults are fine, Vercel detects Next.js
     automatically).

3. **Add your environment variables in Vercel**
   - In the project → Settings → Environment Variables, add:
     - `WHATSAPP_NUMBER` = `919916322955`
     - `UPI_ID` = `9916322955@ibl`
     - `EDIT_PASSWORD` = (your real password — the one you gave me)
   - Redeploy after adding these (Vercel will prompt you, or go to
     Deployments → ⋯ → Redeploy).

4. **Connect a content store so Edit Mode saves persist for everyone**
   - In the Vercel project → Storage tab → Create Database → choose a
     KV/Redis store → connect it to this project.
   - Vercel will automatically add `KV_REST_API_URL` and `KV_REST_API_TOKEN`
     for you — no manual copying needed.
   - Redeploy once more after this connects.
   - Until this step is done, the site works fine and Edit Mode will
     unlock, but saved edits won't stick between visits.

5. **You now have a live URL**, something like `cakespath.vercel.app`
   - Paste that straight into your Instagram bio — it works immediately.

6. **Optional: connect a custom domain** (e.g. `cakespath.com`)
   - Buy the domain anywhere (GoDaddy, Namecheap, etc.) if you don't have one.
   - In Vercel → Settings → Domains → add it → follow the DNS instructions
     shown there. Takes a few hours to fully propagate; your `.vercel.app`
     link keeps working the whole time.
   - Once it's live, update `siteUrl` in `lib/config.ts` to your real domain
     and redeploy, so SEO metadata points to the right place.

## Using Edit Mode

- On any page, tap the small "Owner edit" button (top right).
- Enter your password to unlock editing.
- Update the story text and baker photo directly on the page, or add/remove
  real customer reviews — each has its own "Save" button.
- Tap "Editing — tap to exit" to lock it again. Anyone without the password
  only ever sees the read-only site.

**Honest limitation:** this is a simple password gate suited to a small
business site, not bank-grade authentication. Don't reuse a password you
use for banking or email anywhere else for this.

## What's still a placeholder

Per the original brief, these were intentionally left for you to fill in —
nothing here was invented:

- Delivery radius, zones, fee, pickup timings, order cutoff (`lib/config.ts` →
  `deliveryInfo`)
- Product weight/size, ingredients, allergen info (`app/menu/page.tsx`)
- Privacy Policy / Terms / Cancellation & Refund Policy — real text needed
  before relying on these for a live business
- Customer reviews — real ones only, added via Edit Mode

## Local development

```
npm install
npm run dev
```

Visit `http://localhost:3000`. Edit Mode will unlock locally too, using
the password in `.env.local`, but saved edits won't persist without a KV
store connected (same as step 4 above, optional for local testing).
