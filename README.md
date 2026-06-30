# PromptCraft AI

A premium, AI-powered prompt generation site built with Next.js 15, React 19, TypeScript, and Tailwind CSS.

## Design direction

The brand leans into "prompt as craft": a console/terminal motif (the hero's prompt
generator is styled like a macOS terminal window) paired with a warm ink/parchment +
ember-orange palette instead of the generic purple-gradient SaaS look. Type pairing is
Space Grotesk (display) + Inter (body) + JetBrains Mono (labels, prompt output) — the
mono face reinforces the "crafting" theme anywhere a prompt or model name appears.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What's fully implemented

- **Homepage**: hero with a working prompt console (model dropdown, generation, copy /
  download / favorite / share, optimize / expand / shorten / rewrite, local prompt
  history), AI model marquee, categories grid (20 categories), trending prompts,
  features grid + animated stats, testimonials, FAQ (with FAQPage schema), CTA.
- **Prompt engine** (`lib/prompt-engine.ts`): deterministic, model-aware template
  builder — no API key needed for the free tier. Swappable for a live LLM call later
  (see `app/api/generate/route.ts`, already wired with input sanitization and a
  per-IP rate limiter).
- **Templates library page**: search input + category filter UI, ready to connect to a
  real database (currently renders the sample prompt set from `lib/data.ts`).
- **Blog**: index page + dynamic `[slug]` route with per-post SEO metadata, ready to
  swap the in-file `POSTS` map for a CMS or MDX pipeline.
- **Legal pages**: about, contact (working form markup), privacy, terms, disclaimer,
  DMCA — placeholder copy, structured and ready for real legal review.
- **SEO**: dynamic `sitemap.xml` and `robots.txt` (via Next's file conventions),
  per-page metadata, Open Graph + Twitter cards, Organization / WebSite /
  SoftwareApplication / FAQPage JSON-LD, semantic HTML, breadcrumbs on templates page.
- **Theming**: light/dark mode via `next-themes`, system-aware, no flash on load.
- **Performance**: server components by default, fonts loaded via `next/font` (no
  layout shift), marquee/animations respect `prefers-reduced-motion`, route-level code
  splitting via the App Router.
- **Security baseline**: security headers in `next.config.mjs`, input sanitization and
  rate limiting in the API route, no inline event handlers, CSP-friendly structure.

## What's intentionally scaffolded, not built

This brief asked for an entire SaaS product including a CMS-backed blog, admin panel
with analytics and user management, and accounts. Building all of that with real
auth/database/payments is a multi-week project, not a single response. To keep this
genuinely useful rather than a wall of fake code, the pieces above are real and
working; the following are clearly marked extension points:

- **Admin panel** (dashboard, CRUD for templates/categories/blog, analytics, user
  management, site & SEO settings): not built. Recommended path: a `/admin` route
  group protected by middleware + an auth provider (Clerk/Auth.js), backed by Postgres
  via Prisma, with the existing `lib/data.ts` shape as your initial schema.
- **Accounts / login**: the brief specifies no login required for core use, so this
  was left out by design. Add Auth.js when you need saved-prompt sync across devices.
- **Real template database**: `lib/data.ts` currently holds representative sample data
  (20 categories, 6 trending prompts, 4 blog posts). Swap for Postgres/Prisma or a
  headless CMS (Sanity/Contentful) and the UI components don't need to change.
- **Image generation previews / OG image**: `/og-image.png` is referenced in metadata
  but not generated — add a real image asset or a `app/opengraph-image.tsx` route.

## Folder structure

```
app/                 routes (App Router), each page exports its own metadata
  api/generate/       prompt generation API (validated, rate-limited)
  blog/[slug]/        dynamic blog post route
  templates/          template library route
components/
  layout/             header, footer
  sections/           homepage sections (hero, console, categories, etc.)
lib/
  prompt-engine.ts    core generation logic
  data.ts             sample content (categories, prompts, FAQs, testimonials)
  utils.ts            cn() class helper
```

## Production checklist before launch

1. Replace `lib/data.ts` with a real data source.
2. Add a real `/og-image.png` (1200×630) and `/logo.png`.
3. Run `npm run build` and fix any type errors surfaced by your exact dependency
   versions (pinned versions in `package.json` may drift — Next 15 / React 19 are
   young and patch frequently).
4. Have legal review the placeholder policy pages.
5. Wire the contact form to a real submission handler (e.g. a server action or
   Resend/Formspree).
6. Run Lighthouse against a production build (`next build && next start`) — dev mode
   scores are not representative.
