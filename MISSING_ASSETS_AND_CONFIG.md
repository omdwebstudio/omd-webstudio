# Owner-Provided Assets & Missing Configuration

This project intentionally avoids fabricating founder portraits, client logos, client case studies, contact details, or fake form submissions. Complete the items below as your studio assets and accounts are finalized.

## 1. Visual Assets (Currently Marked Placeholders)
- **Founder Portrait (`Om Deshmukh`)**:
  - Currently rendered via `<PlaceholderVisual />` on `/` (`src/app/page.tsx`) and `/about/om-deshmukh` (`src/app/about/om-deshmukh/page.tsx`).
  - Action: Add a high-resolution portrait image (e.g., `public/images/om-deshmukh.jpg`) and render it using `next/image` with descriptive `alt` text.
- **Portfolio / Case Study Screenshots**:
  - Currently rendered via `<PlaceholderVisual />` in `src/app/page.tsx`, `src/app/work/page.tsx`, and `src/app/work/[slug]/page.tsx`.
  - Action: Add genuine screenshots to `public/images/work/` and update `src/data/projects.ts` as real engagements and screenshots are ready.
- **Open Graph Social Sharing Image**:
  - Action: Add `src/app/opengraph-image.png` (1200x630) or `src/app/opengraph-image.tsx` once final brand artwork is ready.

## 2. Contact & Social Configuration
- **Studio Email Address**:
  - Set `NEXT_PUBLIC_CONTACT_EMAIL` in `.env.local` / Vercel to display your live email in the footer and `/contact`.
- **Verified Social / Professional Profiles**:
  - Add verified URLs (e.g., GitHub, LinkedIn, X) to `siteConfig.founder.verifiedLinks` in `src/lib/site-config.ts`. These automatically populate the footer and `sameAs` in `Organization` and `Person` JSON-LD.

## 3. Contact Form Delivery Provider
- `/api/contact` (`src/app/api/contact/route.ts`) currently returns HTTP `503` with an honest configuration notice until a provider is connected.
- Action: Set either `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (recommended) or `WEB3FORMS_ACCESS_KEY` in Vercel Environment Variables.

## 4. Custom Domain & Production Indexing
- Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_ALLOW_INDEXING=true` in Vercel Production once the domain is purchased and connected.
