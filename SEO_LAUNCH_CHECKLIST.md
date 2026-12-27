# OMD Webstudio — SEO Launch Checklist

Complete these steps when transitioning from the temporary Vercel URL to your purchased custom domain.

## 1. Domain & Environment Configuration
- [ ] Purchase and connect the final domain in Vercel.
- [ ] Set `NEXT_PUBLIC_SITE_URL` in Vercel **Production** to the exact canonical URL (e.g., `https://omdwebstudio.in`, no trailing slash).
- [ ] Set `NEXT_PUBLIC_ALLOW_INDEXING=true` in Vercel **Production**.
- [ ] Confirm **Preview** deployments still return `noindex, nofollow` and `Disallow: /` in `/robots.txt`.

## 2. Technical Verification
- [ ] Visit `/sitemap.xml` on the production domain and confirm all 16+ routes use the live domain.
- [ ] Visit `/robots.txt` and confirm `Allow: /` and the `Sitemap:` URL point to the live domain.
- [ ] Inspect `<link rel="canonical">` and `og:url` in page source across `/`, `/services/*`, `/work/*`, `/about/om-deshmukh`, and `/insights/*`.
- [ ] Validate JSON-LD (`Organization`, `WebSite`, `Person`, `ProfilePage`, `Service`, `BreadcrumbList`) using Google Rich Results Test.

## 3. Search Engine Registration
- [ ] Add and verify the domain property in **Google Search Console**.
- [ ] Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.
- [ ] Request indexing for key pages: `/`, `/services`, `/about/om-deshmukh`, and `/contact`.
- [ ] Optionally verify the site in **Bing Webmaster Tools**.

## 4. Owner Assets & Trust Signals
- [ ] Replace the founder portrait placeholder with a genuine photograph of Om Deshmukh.
- [ ] Replace project screenshot placeholders with real screenshots as client and studio work goes live.
- [ ] Add verified `NEXT_PUBLIC_CONTACT_EMAIL` and verified social/GitHub/LinkedIn links in `src/lib/site-config.ts`.
