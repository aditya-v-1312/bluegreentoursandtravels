# BlueGreen™ Tours and Travel

**EXPLORE • PLAN • TRAVEL**

Official website for **BlueGreen™ Tours and Travel**, built with Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, and Framer Motion.

## Features
- **Brand Identity:** Built around the official BlueGreen™ Tours and Travel logo palette (royal ocean blue, deep navy, crisp white, and leaf-to-emerald green).
- **Pages:** Home (`/`), Destinations (`/destinations`), Experiences (`/experiences`), Visa Services (`/visa`), About (`/about`), Interactive 4-Step Trip Planner (`/plan`), Sitemap (`/sitemap`, `/sitemap.xml`), and `robots.txt`.
- **Interactive Tools:**
  - Natural Earth projection Global Flight Network route map
  - Filterable Packages & 3★–5★ Hotels showcase with day-by-day itinerary modal
  - Floating Trip Concierge chatbot & Enquiry Modal wired to `/api/enquiry`
  - Urgent 24–48 hour Hotel Desk workflow & WhatsApp quick connect
  - Optional skippable intro flight animation with replay trigger

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm start
```

## Customization
- Update phone numbers, WhatsApp number, email addresses, office address, and hours in `src/data/siteConfig.ts`.
- Optionally set `GOOGLE_SHEETS_WEBHOOK_URL` and `ENQUIRY_EMAIL_WEBHOOK_URL` environment variables to forward `/api/enquiry` submissions.
