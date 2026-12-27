# OMD Webstudio

> **Digital, with intention.**  
> Independent digital studio from India founded by **Om Deshmukh**, crafting thoughtful websites, custom web applications, UI/UX design, e-commerce storefronts, and technical SEO foundations.

---

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 with custom editorial design tokens
- **Typography:** `DM Serif Display`, `Manrope`, `IBM Plex Mono` via `next/font/google`
- **Motion:** GSAP (scroll-triggered editorial reveals) & Framer Motion (respects `prefers-reduced-motion`)
- **Icons:** Lucide React
- **SEO & Structured Data:** Next.js Metadata API, dynamic `sitemap.ts`, `robots.ts`, Schema.org JSON-LD (`Organization`, `WebSite`, `Person`, `ProfilePage`, `Service`, `BreadcrumbList`)
- **Hosting:** Vercel

---

## Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env.local

# 3. Start local development server
npm run dev
```

Open `http://localhost:3000` in your browser.

### Quality Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## Project Structure

```text
src/
├── app/
│   ├── about/
│   │   ├── om-deshmukh/page.tsx   # Dedicated founder profile + Person/ProfilePage JSON-LD
│   │   └── page.tsx               # About OMD Webstudio
│   ├── api/contact/route.ts       # Validated contact API (Resend / Web3Forms)
│   ├── contact/page.tsx           # Project enquiry page
│   ├── insights/
│   │   ├── [slug]/page.tsx        # Individual article pages
│   │   └── page.tsx               # Insights index
│   ├── privacy-policy/page.tsx    # Privacy policy
│   ├── services/
│   │   ├── page.tsx               # All seven services overview
│   │   ├── web-design-development/page.tsx
│   │   ├── business-websites/page.tsx
│   │   ├── custom-web-applications/page.tsx
│   │   ├── ui-ux-design/page.tsx
│   │   ├── ecommerce-websites/page.tsx
│   │   ├── website-maintenance/page.tsx
│   │   └── seo-services/page.tsx
│   ├── work/
│   │   ├── [slug]/page.tsx        # Case study detail pages
│   │   └── page.tsx               # Portfolio index
│   ├── globals.css                # Palette tokens, editorial grid, reduced motion
│   ├── layout.tsx                 # Root layout, fonts, Organization & WebSite JSON-LD
│   ├── not-found.tsx              # Custom 404 page
│   ├── page.tsx                   # Homepage
│   ├── robots.ts                  # Indexing control (preview vs production)
│   └── sitemap.ts                 # Dynamic XML sitemap
├── components/                    # Navbar, Footer, MotionPrimitives, ContactForm, etc.
├── data/                          # Typed content for services, projects, insights, studio
└── lib/
    ├── seo.ts                     # Metadata & Schema.org JSON-LD builders
    └── site-config.ts             # Central domain, founder, and indexing configuration
```

---

## Environment Variables

See `.env.example` for all supported variables:

| Variable | Purpose | Required |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (e.g. `https://omdwebstudio.in`) | Once domain is purchased |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Set `"true"` only in production after domain is connected | Recommended |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public studio email shown in footer & contact page | Optional |
| `RESEND_API_KEY` | Resend API key for `/api/contact` | One provider required for live form |
| `CONTACT_TO_EMAIL` | Destination inbox for Resend | With `RESEND_API_KEY` |
| `CONTACT_FROM_EMAIL` | Verified sender address in Resend | Optional |
| `WEB3FORMS_ACCESS_KEY` | Alternative form delivery provider key | Alternative to Resend |

---

## Deployment on Vercel

1. Push this repository to GitHub.
2. Import the repository into Vercel.
3. Add environment variables in **Vercel Project Settings -> Environment Variables**:
   - Keep `NEXT_PUBLIC_ALLOW_INDEXING=false` on **Preview** deployments (the codebase also enforces `noindex` whenever `VERCEL_ENV === "preview"`).
   - Configure `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (or `WEB3FORMS_ACCESS_KEY`) for live form submissions.
4. Deploy and verify all routes on the Vercel preview URL.

## Connecting Your Custom Domain

1. Purchase your domain (e.g., `omdwebstudio.in` or `omdwebstudio.com`).
2. Add the domain in **Vercel Project Settings -> Domains** and update your DNS records.
3. Set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` and `NEXT_PUBLIC_ALLOW_INDEXING=true` in Vercel **Production** environment variables.
4. Redeploy so canonical URLs, Open Graph tags, `sitemap.xml`, and `robots.txt` reflect the live domain.

## SEO Launch

Follow [SEO_LAUNCH_CHECKLIST.md](./SEO_LAUNCH_CHECKLIST.md) before and immediately after connecting your custom domain.
