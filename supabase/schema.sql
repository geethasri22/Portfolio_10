-- ============================================================================
-- GEETHA SRI SINGIREDDY PORTFOLIO - SUPABASE POSTGRESQL SCHEMA & RLS POLICIES
-- Run this entire script in the Supabase SQL Editor.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. ADMIN ALLOWLIST HELPER
-- Keeps admin authorization centralized and verifiable inside RLS policies.
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.admin_users (
  email TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed the portfolio owner's email (update if your admin login email differs)
INSERT INTO public.admin_users (email)
VALUES ('singireddygeethasri@gmail.com')
ON CONFLICT (email) DO NOTHING;

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Only authenticated admins can check admin_users
CREATE POLICY "Admins can view admin_users"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (LOWER(auth.jwt() ->> 'email') = LOWER(email));

-- Security-definer helper for RLS policies across all private tables
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE LOWER(email) = LOWER(COALESCE(auth.jwt() ->> 'email', ''))
  );
$$;

-- ============================================================================
-- 2. VISITORS TABLE (Privacy-Conscious Anonymous & Voluntary Identification)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.visitors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  anonymous_id TEXT NOT NULL UNIQUE,
  first_visit_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_visit_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  total_visits INTEGER NOT NULL DEFAULT 1 CHECK (total_visits >= 1),
  is_identified BOOLEAN NOT NULL DEFAULT FALSE,
  name TEXT,
  email TEXT,
  organization TEXT,
  reason TEXT,
  consent_given BOOLEAN NOT NULL DEFAULT FALSE,
  consent_at TIMESTAMPTZ,
  device_category TEXT CHECK (device_category IN ('desktop', 'tablet', 'mobile', 'unknown')) DEFAULT 'unknown',
  browser_category TEXT DEFAULT 'unknown',
  latest_page TEXT DEFAULT '/',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_visitors_anonymous_id ON public.visitors (anonymous_id);
CREATE INDEX IF NOT EXISTS idx_visitors_last_visit_at ON public.visitors (last_visit_at DESC);
CREATE INDEX IF NOT EXISTS idx_visitors_is_identified ON public.visitors (is_identified);
CREATE INDEX IF NOT EXISTS idx_visitors_email ON public.visitors (email) WHERE email IS NOT NULL;

ALTER TABLE public.visitors ENABLE ROW LEVEL SECURITY;

-- Public users CANNOT read, insert, update, or delete visitor rows directly.
-- All public ingestion goes through validated Next.js API routes using service_role.
CREATE POLICY "Admins can read visitors"
  ON public.visitors FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can update visitors"
  ON public.visitors FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete visitors"
  ON public.visitors FOR DELETE TO authenticated
  USING (public.is_admin());

-- ============================================================================
-- 3. VISITOR SESSIONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.visitor_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id UUID NOT NULL REFERENCES public.visitors(id) ON DELETE CASCADE,
  session_token TEXT NOT NULL UNIQUE,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_active_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  duration_seconds INTEGER NOT NULL DEFAULT 0 CHECK (duration_seconds >= 0),
  referrer TEXT DEFAULT 'direct',
  landing_page TEXT DEFAULT '/',
  device_category TEXT CHECK (device_category IN ('desktop', 'tablet', 'mobile', 'unknown')) DEFAULT 'unknown',
  browser_category TEXT DEFAULT 'unknown'
);

CREATE INDEX IF NOT EXISTS idx_sessions_visitor_id ON public.visitor_sessions (visitor_id);
CREATE INDEX IF NOT EXISTS idx_sessions_started_at ON public.visitor_sessions (started_at DESC);

ALTER TABLE public.visitor_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read visitor_sessions"
  ON public.visitor_sessions FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can delete visitor_sessions"
  ON public.visitor_sessions FOR DELETE TO authenticated
  USING (public.is_admin());

-- ============================================================================
-- 4. PAGE VIEWS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.page_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id UUID NOT NULL REFERENCES public.visitors(id) ON DELETE CASCADE,
  session_id UUID REFERENCES public.visitor_sessions(id) ON DELETE CASCADE,
  page_path TEXT NOT NULL DEFAULT '/',
  section TEXT,
  referrer TEXT DEFAULT 'direct',
  viewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_page_views_visitor_id ON public.page_views (visitor_id);
CREATE INDEX IF NOT EXISTS idx_page_views_viewed_at ON public.page_views (viewed_at DESC);
CREATE INDEX IF NOT EXISTS idx_page_views_page_path ON public.page_views (page_path);

ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read page_views"
  ON public.page_views FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can delete page_views"
  ON public.page_views FOR DELETE TO authenticated
  USING (public.is_admin());

-- ============================================================================
-- 5. CONTACT MESSAGES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id UUID REFERENCES public.visitors(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 120),
  email TEXT NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254),
  organization TEXT CHECK (organization IS NULL OR char_length(organization) <= 150),
  subject TEXT NOT NULL CHECK (char_length(subject) BETWEEN 1 AND 200),
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 1 AND 5000),
  status TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'archived')),
  ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON public.contact_messages (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON public.contact_messages (status);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read contact_messages"
  ON public.contact_messages FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can update contact_messages"
  ON public.contact_messages FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete contact_messages"
  ON public.contact_messages FOR DELETE TO authenticated
  USING (public.is_admin());

-- ============================================================================
-- 6. ADMIN NOTIFICATIONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.admin_notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('identified_visitor', 'contact_message', 'system')),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_admin_notifications_created_at ON public.admin_notifications (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_notifications_is_read ON public.admin_notifications (is_read);

ALTER TABLE public.admin_notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read admin_notifications"
  ON public.admin_notifications FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can update admin_notifications"
  ON public.admin_notifications FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete admin_notifications"
  ON public.admin_notifications FOR DELETE TO authenticated
  USING (public.is_admin());

-- ============================================================================
-- 7. PORTFOLIO SETTINGS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.portfolio_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  open_to_opportunities BOOLEAN NOT NULL DEFAULT TRUE,
  email_notifications_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  visitor_greeting_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  auto_reply_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  admin_display_name TEXT NOT NULL DEFAULT 'Geetha Sri Singireddy',
  custom_headline TEXT,
  custom_cgpa TEXT DEFAULT '8.69/10',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.portfolio_settings (id)
VALUES ('default')
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.portfolio_settings ENABLE ROW LEVEL SECURITY;

-- Public can read ONLY non-sensitive display settings via server or anon policy
CREATE POLICY "Public can read portfolio_settings"
  ON public.portfolio_settings FOR SELECT
  TO anon, authenticated
  USING (TRUE);

CREATE POLICY "Admins can update portfolio_settings"
  ON public.portfolio_settings FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can insert portfolio_settings"
  ON public.portfolio_settings FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());

-- ============================================================================
-- 8. UPDATED_AT TRIGGER FUNCTION
-- ============================================================================
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_visitors_updated_at ON public.visitors;
CREATE TRIGGER trg_visitors_updated_at
  BEFORE UPDATE ON public.visitors
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_contact_messages_updated_at ON public.contact_messages;
CREATE TRIGGER trg_contact_messages_updated_at
  BEFORE UPDATE ON public.contact_messages
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_portfolio_settings_updated_at ON public.portfolio_settings;
CREATE TRIGGER trg_portfolio_settings_updated_at
  BEFORE UPDATE ON public.portfolio_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 9. ENABLE SUPABASE REALTIME FOR LIVE ADMIN DASHBOARD
-- ============================================================================
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'visitors'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.visitors;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'visitor_sessions'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.visitor_sessions;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'page_views'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.page_views;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'contact_messages'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.contact_messages;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'admin_notifications'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.admin_notifications;
  END IF;
END $$;
