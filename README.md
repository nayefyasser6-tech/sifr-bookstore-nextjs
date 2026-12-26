# SIFR Books — مكتبة سِفر

A warm, museum-like multi-page bookstore built with **Next.js 14 + React 18 + TypeScript**. English-first (LTR) with a full Arabic (RTL) language toggle. Front-end only — no backend required.

## Pages
- `/` Home — hero, Book of the Month, categories, featured titles, testimonials, newsletter
- `/shop` Catalog — live search, category / price / rating filters, sorting
- `/book/[slug]` Book detail — format choice (paperback / e-book), quantity, reader reviews, related titles
- `/categories` and `/category/[slug]` — category shelves
- `/about`, `/contact` — story and contact form
- `/cart`, `/checkout` — cart with discount code, checkout with order number and invoice
- `/wishlist`, `/login` — wishlist, demo log-in (saved locally) linked to checkout, with guest checkout
- `/shipping`, `/returns`, `/faq`, `/privacy-policy`, `/terms-of-use` — standalone help and legal pages

## Features
- 30 famous general-interest books (novels, stories, children's stories, history, self-development, science, philosophy, technology) with real authors and bilingual synopses.
- Artistic programmatic covers (gradients, patterns, double frames, book spine, sheen) — no external cover images, so nothing breaks and there are no image-rights issues.
- Globe (🌐) language menu in the fixed header translates the whole interface and flips direction; language, theme, cart, wishlist, coupon and demo account persist in `localStorage` and are shared across pages via React Context.
- Discount codes **WELCOME20** / **خصم20** take 20% off; free shipping over $50 with a progress bar.
- Dark mode, scroll-reveal animations, fully responsive down to small phones, no heavy libraries.

## Run locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Production build
```bash
npm run build
npm start
```

## Deploy to Vercel
1. Push the project to a GitHub repository.
2. On [vercel.com](https://vercel.com) choose **Add New → Project** and import the repository.
3. Default settings are enough (Framework: Next.js) — no environment variables needed.
4. Click **Deploy**.

## Notes
- Prices, page counts and publishers are realistic demo data for portfolio presentation.
- Checkout is a front-end demo; no real payments are processed.

✦ Crafted with passion by Al-Mu'tasim | Mister Code
