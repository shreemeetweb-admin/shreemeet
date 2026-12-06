# Shreemeet Enterprises & Mahi Meet NX — Digital Catalog

Architectural materials showcase, interactive showroom walkthrough, and product enquiry portal for **Shreemeet Enterprises** (Turbhe, Navi Mumbai) and **Mahi Meet NX** (Boisar, Maharashtra).

## Overview

- **Five Product Divisions:** Tiles, Sanitaryware & Bath Fittings, Exclusive Products, Adhesives & Protection Sheets, and Paints & Emulsions.
- **Showroom Walkthrough & Storefront:** Scroll-driven architectural showroom experience paired with searchable, filterable category and brand browsing.
- **Quote & Showroom Visit Enquiries:** Multi-item enquiry list drawer and showroom visit scheduling, with optional WhatsApp handoff.
- **Compliance Pages:** Dedicated Privacy Policy (`/privacy`), Terms & Conditions (`/terms`), Disclaimer (`/disclaimer`), and Cookie Policy (`/cookie-policy`).

## High-Level Architecture

- **Frontend & Server Rendering:** Next.js (App Router), React, TypeScript, Tailwind CSS, GSAP, and Lenis.
- **Data & Media Storage:** Managed PostgreSQL database and object storage for catalog metadata, product imagery, and enquiry records.
- **Deployment & Edge:** Containerized Node.js execution on Railway (`railway.json`) with `/api/health` readiness checks, fronted by a CDN/HTTPS proxy.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create your local environment file from the template:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your local credentials in `.env.local` (never commit `.env.local` or any real secrets).
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser.

## Environment Variables

All required and optional environment variables are documented in [`.env.example`](.env.example). Configure the following in your environment or hosting dashboard using your own values:

- **Application URLs & Origins:** `NEXT_PUBLIC_SITE_URL`, `ALLOWED_ORIGINS` (e.g., `https://your-domain.com`)
- **Database & Storage:** `NEXT_PUBLIC_SUPABASE_URL` (`https://your-project-ref.supabase.co`), `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET` (`your_bucket_name`)
- **Staff Session & Edge Configuration:** Application access/session secrets and optional CDN/cache variables as listed in `.env.example`

## Production Deployment (Railway)

1. Push your repository to your connected Git branch.
2. In your Railway service settings, add all production environment variables from `.env.example` (set `NODE_ENV=production` and `NEXT_PUBLIC_SITE_URL` / `ALLOWED_ORIGINS` to `https://your-domain.com`).
3. Railway uses `railway.json` to run `npm run build` and start the server with `npm run start` (`next start -H 0.0.0.0`), binding to the platform-assigned `PORT`.
4. Confirm the `/api/health` endpoint returns `200 OK` and point your production domain DNS/proxy to Railway with HTTPS enabled.
