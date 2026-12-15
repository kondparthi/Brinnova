# Brinnova Project Chat Memory

Last reviewed: 2026-05-13

Latest content pass:
- `Brinnova website content.pdf` was added as the current copy/reference file.
- The requested PDF change pass updated homepage stats, booking/location presentation, service labels, About/Vision/Infrastructure content, blog entries, and service-page figure bars.
- `/blogs` now routes to the blog listing for compatibility with the previous website URL.

## Project Snapshot

Brinnova is a Vite + React 18 marketing and lead-generation site for a transitional care and rehabilitation centre. The app is mostly content-data driven, with service, location, blog, team, testimonial, FAQ, and stats content stored under `src/data`.

Primary stack:
- React 18
- React Router v6
- React Helmet Async for page SEO metadata
- Tailwind CSS
- Vite 5
- Express + better-sqlite3 API in `api/`

## Commands

Frontend:
- Install: `npm install`
- Dev server: `npm run dev -- --host 127.0.0.1 --port 5173`
- Production build: `npm run build`
- Preview build: `npm run preview`

API:
- Folder: `api/`
- Install: `npm install`
- Start: `npm start`
- Dev: `npm run dev`

Verification performed:
- `npm run build` passed on 2026-05-13.
- Local Vite server started on `http://127.0.0.1:5174/` because port `5173` was already occupied.
- Checked `/`, `/services/neurological-recovery`, `/contact`, and `/assets/hero.mp4`; all returned HTTP 200 from the dev server.

## App Structure

Entrypoints:
- `src/main.jsx`
- `src/App.jsx`
- `src/index.css`

Layout:
- `src/components/layout/Layout.jsx`
- `src/components/layout/Header.jsx`
- `src/components/layout/Footer.jsx`
- `src/components/layout/MobileNav.jsx`
- `src/components/layout/FloatingButtons.jsx`
- `src/components/layout/MobileStickyBar.jsx`

Shared UI:
- `src/components/ui/AppointmentModal.jsx`
- `src/components/ui/LeadForm.jsx`
- `src/components/ui/FAQAccordion.jsx`
- `src/components/ui/PageHero.jsx`
- `src/components/ui/Breadcrumb.jsx`

Home sections:
- `src/components/sections/Hero.jsx`
- `src/components/sections/BookingBar.jsx`
- `src/components/sections/ServicesGrid.jsx`
- `src/components/sections/RehabZones.jsx`
- `src/components/sections/RehabZonesGrid.jsx`
- `src/components/sections/LocationsStrip.jsx`
- `src/components/sections/Testimonials.jsx`
- `src/components/sections/VideoTestimonials.jsx`

Data:
- `src/data/site.js`: global phone, WhatsApp, social, nav links
- `src/data/services.js`: service and rehab-zone content
- `src/data/locations.js`: location pages
- `src/data/blog.js`: blog posts
- `src/data/faqs.js`: home FAQs

## Routes

Defined in `src/App.jsx`:
- `/`
- `/about`
- `/vision-mission`
- `/specialists`
- `/infrastructure`
- `/blog`
- `/blog/:slug`
- `/contact`
- `/privacy-policy`
- `/terms`
- `/services/:slug`
- `/rehab-zones/:slug`
- `/locations/:slug`
- `/admin`
- `*` fallback to `NotFound`

Service and rehab-zone pages are rendered by `src/pages/services/ServicePage.jsx`. Location pages are rendered by `src/pages/locations/LocationPage.jsx`.

## Brand And Content Notes

Brand:
- Brinnova
- Domain: `https://www.brinnovacare.com`
- Phone: `+91 91005 55511`
- Email: `care@brinnovacare.com`
- Main CTA: appointment booking / callback / WhatsApp

Main centers:
- HITEC City, Hyderabad
- Banjara Hills, Hyderabad
- Indore and Bhubaneswar are marked as new/coming soon in navigation and location data.

Design direction:
- Medical/rehabilitation website with blue/orange brand palette.
- Homepage first viewport is a full-screen hero video with fixed transparent header.
- Forms post to `/api/submit` and `/api/callback`.

## Deployment Notes

Static site deploy target appears to be `/var/www/brinnova`.

Nginx config:
- `api/brinnova.nginx.conf`
- `/api/` proxies to `http://127.0.0.1:3001/`
- SPA fallback uses `try_files $uri $uri/ /index.html`

API server:
- `api/server.js`
- Stores submissions in SQLite at `api/data/brinnova.db` by default.
- Admin endpoint requires bearer token from `ADMIN_SECRET`.

## Review Findings To Address

High priority:
- `brinnova_key.pem` is tracked by git. Treat as exposed: rotate the key, remove it from repo history if needed, and add PEM files to `.gitignore`.
- `api/server.js` falls back to `ADMIN_SECRET = 'change-me-please'`. Production must always set a real secret and fail closed if missing.
- `api/server.js` validates `/submit` with `if (!name && !phone)`, which allows submissions missing either name or phone. It should likely require both.

Content/data issues:
- `src/data/site.js` links to `/services/transitional-care`, but `src/data/services.js` has no matching `transitional-care` service object. This route falls through to the not-found flow.
- Referenced images missing from `public/`:
  - `/assets/img/Respiratory/web-banner.jpg`
  - `/assets/img/spine_clinic/web-banner.jpg`
  - `/assets/img/location-coming.webp`
  - `/assets/img/og-image.jpg`
- Many pages reference `/assets/img/og-image.jpg` for Open Graph/Twitter previews, but the asset is absent.

UX and SEO opportunities:
- The home hero has no visible headline, supporting copy, or primary CTA in `Hero.jsx`; it is video-only. This is visually clean but weak for first-viewport clarity and accessibility.
- The home hero also does not provide a visible page-level H1.
- Form submission in `BookingBar.jsx` and callback silently shows success even if the API request fails. This may hide lead-capture failures.
- Dev API CORS allows `http://localhost:5173`, but Vite may run on `127.0.0.1:5174` when 5173 is occupied. Local form testing can fail unless the dev origin is added or Vite is pinned/proxied.

## Working Preferences For Future Changes

When editing this project:
- Prefer updating central data files before hardcoding page-specific content.
- Keep SEO metadata and sitemap entries in sync when adding/removing routes.
- Check asset paths against `public/` after changing service/location/blog data.
- Run `npm run build` before handoff.
- Avoid committing local deployment keys, `.env.local`, SQLite DBs, or generated build artifacts unless explicitly requested.
