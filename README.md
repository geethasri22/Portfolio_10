# Geetha Sri Singireddy — Full-Stack Portfolio Application

Production-ready personal portfolio web application built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Supabase (PostgreSQL, Auth, Realtime, Row Level Security)**, and **Resend**.

---

## Key Features

- **Editorial Cinematic Frontend**: Dark violet/purple starry-sky aesthetic (`#06020B`, `#291153`, `#5521A0`, `#602A3A`, `#A9403E`, `#A452A1`, `#D5C5DC`) with Cormorant Garamond + DM Sans typography, scroll-triggered reveals, and reduced-motion support.
- **Centralized Content Layer**: Edit `src/data/portfolio.ts` to update personal details, CGPA, skills, projects, experience, certifications, and achievements in one place.
- **Interactive Project Case Studies**: Hierarchical showcase featuring **PhishSense-X**, **Dear Diary AI**, **MENTO**, **HealthAI**, **Credit Card Approval Prediction**, **FloodResQ-AI**, and **ServiceNow** applications with architecture breakdowns and modal case studies.
- **Full-Stack Contact System (`/api/contact`)**: Zod validation, honeypot & rate-limiting protection, duplicate-submission prevention, Supabase persistence, live admin notification, and Resend email alerts + optional visitor acknowledgement.
- **Privacy-Conscious Visitor Analytics (`/api/track`) & Voluntary Identification (`/api/identify`)**: Records anonymous sessions without invasive fingerprinting; lets visitors optionally introduce themselves via the "Say Hello" widget with explicit consent; includes self-service deletion at `/privacy`.
- **Private Real-Time Admin Dashboard (`/admin`)**: Protected by Supabase Auth + `ADMIN_EMAIL` allowlist and middleware. Displays live visitor activity, unread contact inbox, Daily/Weekly/Monthly analytics charts, real-time notifications via Supabase Realtime (`postgres_changes`), and portfolio settings.

---

## 1. Local Development Setup

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

RESEND_API_KEY=re_your_resend_api_key
RESEND_FROM_EMAIL=Portfolio <onboarding@resend.dev>

CONTACT_EMAIL=singireddygeethasri@gmail.com
ADMIN_EMAIL=singireddygeethasri@gmail.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Optional Cloudflare Turnstile
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
```

Start the dev server:

```bash
npm run dev
```

Visit `http://localhost:3000`.

---

## 2. Supabase Database & RLS Setup

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in your Supabase Dashboard.
3. Paste the full contents of [`supabase/schema.sql`](./supabase/schema.sql) and click **Run**.
4. Verify:
   - Tables created: `admin_users`, `visitors`, `visitor_sessions`, `page_views`, `contact_messages`, `admin_notifications`, `portfolio_settings`.
   - Row Level Security (RLS) is enabled on all tables.
   - `public.is_admin()` checks `admin_users` against `auth.jwt() ->> 'email'`.
   - `supabase_realtime` publication includes `visitors`, `visitor_sessions`, `page_views`, `contact_messages`, and `admin_notifications`.
5. Copy **Project URL**, **anon public key**, and **service_role secret key** from **Project Settings → API** into `.env.local` (never expose `SUPABASE_SERVICE_ROLE_KEY` in client code).

---

## 3. Admin Account Setup (`/admin`)

1. In Supabase Dashboard, go to **Authentication → Users → Add User**.
2. Create a user with `singireddygeethasri@gmail.com` (matching `ADMIN_EMAIL` in `.env.local` and `public.admin_users` in `supabase/schema.sql`) and set a strong password.
3. Under **Authentication → URL Configuration**, add:
   - Site URL: `https://your-domain.vercel.app` (or `http://localhost:3000` locally)
   - Redirect URLs: `https://your-domain.vercel.app/admin`, `http://localhost:3000/admin`
4. Sign in at `/admin/login` (this route is intentionally omitted from public navigation and blocked in `robots.txt`).

---

## 4. Resend Email Service Setup

1. Create an account and API key at [resend.com](https://resend.com).
2. Set `RESEND_API_KEY` in `.env.local` and Vercel environment variables.
3. For initial testing, `RESEND_FROM_EMAIL="Portfolio <onboarding@resend.dev>"` only delivers to your own Resend account email (`singireddygeethasri@gmail.com`).
4. For production visitor acknowledgement emails to external addresses, verify a custom sending domain in Resend (e.g., `portfolio@yourdomain.com`) and update `RESEND_FROM_EMAIL`.

---

## 5. Replacing Portrait & Resume Files

- **Portrait Photograph**: Place your image at `public/images/portrait.jpg` and set `portraitImagePath: "/images/portrait.jpg"` inside `src/data/portfolio.ts`.
- **Official Resume PDF**: Replace `public/Geetha_Sri_Singireddy_Resume.pdf` with your latest designed PDF using the same filename (or update `resumePath` / `resumeFileName` in `src/data/portfolio.ts`).

---

## 6. Vercel Deployment Instructions

1. Push this repository to a private or public GitHub repository (`geethasri22`).
2. Import the repository in [vercel.com/new](https://vercel.com/new).
3. Add all environment variables from `.env.example` under **Project Settings → Environment Variables** (`Production` and `Preview`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
   - `CONTACT_EMAIL` (`singireddygeethasri@gmail.com`)
   - `ADMIN_EMAIL` (`singireddygeethasri@gmail.com`)
   - `NEXT_PUBLIC_SITE_URL` (your production `https://...` URL)
4. Click **Deploy**.

### Custom Domain Configuration

1. In Vercel **Project Settings → Domains**, add your custom domain (e.g., `geethasri.dev`).
2. Configure the DNS `A` / `CNAME` records shown by Vercel at your domain registrar.
3. Update `NEXT_PUBLIC_SITE_URL` in Vercel and **Site URL / Redirect URLs** in Supabase Auth to match your custom domain.

---

## 7. Production Testing Checklist

- [ ] `npm run typecheck`, `npm run lint`, and `npm run build` pass with zero errors.
- [ ] Homepage sections, smooth scroll, active nav highlighting, mobile menu, and case study modals work across desktop, tablet, and mobile viewports.
- [ ] Resume PDF downloads cleanly from Navbar and Hero.
- [ ] Email (`mailto:`), Phone (`tel:`), LinkedIn, GitHub, LeetCode, and verified Demo links open correctly.
- [ ] Visiting the site in an incognito window records an anonymous visit in Supabase `visitors` and `page_views` (with `is_identified = false`).
- [ ] Submitting the optional "Say Hello" widget updates the visitor record, creates an `admin_notifications` row, appears live in `/admin` without refresh, and emails `singireddygeethasri@gmail.com`.
- [ ] Submitting the Contact Form stores the message in `contact_messages`, triggers rate limiting on rapid repeats, sends the email alert, and updates `/admin` Contact Inbox in real time.
- [ ] Unauthenticated requests to `/admin` redirect to `/admin/login`; requests to `/api/admin/overview` return `401 Unauthorized`.
- [ ] Non-admin Supabase accounts cannot read `visitors` or `contact_messages` due to RLS policies.
- [ ] Submitting deletion on `/privacy` removes the associated visitor row from Supabase.
