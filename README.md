# Noah Green Window Cleaning

A production-ready, fully indexable, A2P/10DLC-compliant marketing website for **Noah Green**, a window cleaning sole proprietorship serving Champaign, Urbana, and the surrounding Champaign County area in central Illinois.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS**. Everything that can be is statically generated.

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server (http://localhost:3000)
npm run dev

# 3. Build for production
npm run build

# 4. Start the production server
npm run start
```

Requires Node.js 18.18+ (developed on Node 20+).

---

## Tech stack

- **Next.js 14** (App Router, static generation)
- **TypeScript**
- **Tailwind CSS** (custom blue/green/white palette)
- No database and no server-side form handling. The lead form is the hosted **GoHighLevel (GHL)** form embedded as an iframe, so it manages its own fields, consent, and submission.

---

## Where to edit content

### 1. Business and legal info: `src/siteConfig.ts`  (START HERE)

This is the **single source of truth**. Business name, phone, email, service area, domain, social links, legal entity description, and legal dates all live here. Every page, form, footer, and legal document reads from this file, so a change here updates the whole site. This is critical for A2P/10DLC: carriers reject SMS registration when business details are inconsistent across the site.

| Need to change... | Edit in `siteConfig.ts` |
| --- | --- |
| Public phone number | `phone` and `phoneHref` |
| Contact email | `email` |
| Service-area cities | `serviceAreaCities` (also add a page, see below) |
| Social links | `social` (empty strings are hidden automatically) |
| Legal "last updated" date | `legalEffectiveDate` |
| Copyright year | `currentYear` |

### 2. Page copy and data (`src/lib/`)

- `lib/services.ts` — the two services (cards, nav, footer, sitemap).
- `lib/locations.ts` — the service-area list (cards, nav, footer, sitemap).
- `lib/locationsContent.ts` — the **unique long-form copy** for each location page.
- `lib/posts.ts` — blog post metadata (title, date, excerpt, image). Post bodies live in each post's `page.tsx`.
- `lib/faqs.ts` — FAQ questions and answers (homepage teaser + contact page + FAQ schema).

### 3. Page layouts (`src/app/`)

Each route is a folder with a `page.tsx`. Location pages are generated from `lib/locationsContent.ts` via `src/app/locations/[slug]/page.tsx`.

### 4. Images (`public/images/`)

All images are **real licensed stock photos from [Pexels](https://www.pexels.com/license/)** (free for commercial use, no attribution required). They are stored locally in `public/images/` as `.jpg`. Each `<Image>` in the code has a comment noting it is a licensed stock photo and a `SWAP POINT` where Noah's own photos can replace them.

**To use Noah's real photos:** drop a real `.jpg`/`.png`/`.webp` into `public/images/` (keep the same file name to avoid editing code, or update the `src="..."` in the relevant page). If you host images on a remote CDN instead, add the hostname to `images.remotePatterns` in `next.config.mjs`.

Files (currently real stock photos, swap for Noah's own when available):
- `hero-window-cleaning.jpg` — homepage hero (a pro cleaning a home window)
- `service-residential.jpg`, `service-commercial.jpg` — service pages
- `about-windows.jpg` — About page image (clean sunlit windows; we intentionally do NOT use a stock person as "Noah". Replace with a real photo of Noah when available.)
- `blog-*.jpg` — blog post images
- `og-cu-window-washing.jpg` — social share image (1200x630; regenerate if the business name changes)

---

## How to swap the brand name later (if Noah registers a DBA)

The business currently operates as a sole proprietorship under the legal name **Noah Green** with **no DBA**.

If Noah ever registers a DBA:

1. Open `src/siteConfig.ts`.
2. Change `businessName` to the new public-facing name. This updates the logo, header, footer, titles, and most visible copy.
3. If the **legal entity** also changes (for example, forming an LLC), update `legalEntity`, `ownerName`, and the legal-page language accordingly. **Do not** describe the business as an LLC, corporation, or partnership while it remains a sole proprietorship.
4. Regenerate `public/images/og-cu-window-washing.svg` with the new name (the name is baked into that image).
5. Re-run `npm run build` and re-submit any A2P/brand registration so carrier records match the site.

Because the name is read from one field, almost everything updates automatically. Do not hardcode the business name anywhere else.

---

## The lead form (single, reusable, compliant)

There is exactly **one** lead form component: `src/components/LeadForm.tsx`. It embeds the hosted GoHighLevel form via iframe and loads `form_embed.js` once (through `next/script`, `afterInteractive`) so the iframe auto-resizes.

The GHL form provides its own fields (First Name, Last Name, Phone, Email), its **two optional, unchecked SMS consent checkboxes** (transactional + marketing), the **Privacy Policy / Terms** links, and the **post-submit thank-you redirect**. The website therefore renders **no duplicate** fields, checkboxes, or consent text. Reuse `<LeadForm />` (or the `<QuoteCTA />` wrapper) anywhere a form is needed so every form stays identical.

To change the form, update the GHL form (form id `xHo6QYKQ8HDInvT6uWzR`) in GoHighLevel, or change the id in `LeadForm.tsx`.

> **Important:** Make sure the GHL form's two consent checkboxes use the exact transactional and marketing language from the project brief, that both are optional (not required to submit), and that on submit it redirects to a dedicated thank-you page (this site provides `/thank-you`). Verify this inside GoHighLevel.

---

## SEO and technical notes

- Every listed page is indexable (no `noindex` anywhere).
- Per-page unique title, meta description, canonical, Open Graph, and Twitter tags via `src/lib/seo.ts`.
- `sitemap.xml` and `robots.txt` are auto-generated (`src/app/sitemap.ts`, `src/app/robots.ts`).
- Structured data (`src/lib/schema.ts`): `LocalBusiness` (sitewide), `Service` (service pages), `Article` (blog posts), `BreadcrumbList` (breadcrumbs), `FAQPage` (FAQ).
- Semantic HTML, one `<h1>` per page, descriptive `alt` text, accessible focus states and labels, `next/image` with lazy loading.

---

## A2P / 10DLC registration text (ready to paste into GoHighLevel)

Use these exactly when filling out the GHL / Twilio campaign registration. Keep business name, phone, email, domain, and service area identical to `siteConfig.ts`.

**Business type:** Sole proprietorship
**Legal business name:** Noah Green
**Website:** https://cuwindowwash.com
**Email:** noahzgreen1@gmail.com
**Phone:** +1 217-393-3601

**Campaign use-case description:**

> This campaign sends confirmations, updates, and reminder messages to customers from Noah Green through the website, and opt in to receive marketing and promotional messages, including special offers, discounts, and seasonal service reminders.

**How end users consent (opt-in description):**

> End users opt in by visiting https://cuwindowwash.com/contact, filling out the fields, and optionally selecting checkboxes to consent to receive transactional communications such as appointment confirmations, scheduling reminders, and service notifications. Users may also separately opt in to receive marketing and promotional messages from Noah Green, including special offers, discounts, and seasonal service reminders.

**Sample messages (examples for the registration form):**

- Transactional: "Hi {Name}, this is Noah Green Window Cleaning confirming your window cleaning on {Date} at {Time}. Reply HELP for help or STOP to opt out. Msg & data rates may apply."
- Marketing: "Hi {Name}, it's Noah Green Window Cleaning. Spring is here. Book now and save on your seasonal window cleaning. Reply HELP for help or STOP to opt out. Msg & data rates may apply."

**Opt-in checkbox language (must match the website and the form):**

- Transactional: "By checking this box, I consent to receive transactional messages related to my account or the services I have requested from Noah Green. These messages may include appointment confirmations, scheduling reminders, and service notifications among others. Message frequency may vary. Message & Data rates may apply. Reply HELP for help or STOP to opt out."
- Marketing: "By checking this box, I consent to receive marketing and promotional messages, including special offers, discounts, and seasonal service reminders, among others, from Noah Green. Message frequency may vary. Message & Data rates may apply. Reply HELP for help or STOP to opt out."

The Privacy Policy (`/privacy`) and Terms (`/terms`) pages include the SMS sections, the no-lead-sharing and no-affiliate-marketing language, the required mobile-information sharing statement, and Illinois governing law that carriers look for during review.

---

## TODO: facts and inputs to verify with Noah

These are items to confirm or fill in before or shortly after launch:

- [ ] **Insurance:** The site intentionally does **not** claim "fully insured" anywhere yet (an unverified claim can read as deceptive and risk the A2P review). Once Noah confirms active insurance, add an "Insured" line to the trust band (`src/components/TrustBand.tsx`) and the About page (`src/app/about/page.tsx`). Search for the `insur` TODO comments.
- [ ] **Response time:** No hard response-time guarantee is advertised. Once Noah decides what he can commit to, add a specific line (for example, "Most quotes answered same day") in `src/components/HowItWorks.tsx` and `src/app/contact/page.tsx`. Search for the response-time TODO comments.
- [ ] **Pricing figures:** The Pricing section (`src/components/Pricing.tsx`) explains the transparent, custom-quote pricing structure but shows no dollar amounts yet. Once Noah sets starting prices, add them where the `TODO` comment is. Do not show invented numbers.
- [ ] **Photos:** The site uses real licensed Pexels stock photos. When Noah has his own photos (especially a real photo of him for the About page, currently `about-windows.jpg`), drop them into `public/images/` keeping the same file names. Search the code for `SWAP POINT`.
- [ ] **Testimonials:** `src/components/Testimonials.tsx` shows clearly-marked **sample** reviews. Replace them with real, verifiable customer reviews and remove the "Sample review" labels.
- [ ] **GHL form check:** Confirm the embedded GoHighLevel form uses the exact two consent checkboxes (verbatim text above), both optional, with separate Privacy and Terms links, and that it redirects to `/thank-you` on submit (no multi-step opt-in chain).
- [ ] **Service area:** Confirmed as Champaign, Urbana, Savoy, Mahomet, St. Joseph, Monticello. Add Tolono, Rantoul, or others later by adding to `lib/locations.ts` and `lib/locationsContent.ts`.
- [ ] **Domain + DNS:** Point `cuwindowwash.com` at the deployment and serve over HTTPS.
- [ ] **Google Business Profile:** Add the URL to `social.googleBusiness` in `siteConfig.ts` once it exists (it will appear in the footer and structured data automatically).
- [ ] **Private A2P/Twilio brand registration:** Noah's real home/business address is used **only** in the private brand registration, not anywhere on the public site.
- [ ] **Legal review:** Have the Privacy Policy and Terms reviewed by a qualified professional before relying on them.

---

© 2026 Noah Green. All rights reserved.
