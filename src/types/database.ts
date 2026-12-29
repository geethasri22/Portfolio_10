export type DeviceCategory = "desktop" | "tablet" | "mobile" | "unknown";

export interface VisitorRecord {
  id: string;
  anonymous_id: string;
  first_visit_at: string;
  last_visit_at: string;
  total_visits: number;
  is_identified: boolean;
  name: string | null;
  email: string | null;
  organization: string | null;
  reason: string | null;
  consent_given: boolean;
  consent_at: string | null;
  device_category: DeviceCategory;
  browser_category: string;
  latest_page: string;
  created_at: string;
  updated_at: string;
}

export interface VisitorSessionRecord {
  id: string;
  visitor_id: string;
  session_token: string;
  started_at: string;
  last_active_at: string;
  duration_seconds: number;
  referrer: string;
  landing_page: string;
  device_category: DeviceCategory;
  browser_category: string;
}

export interface PageViewRecord {
  id: string;
  visitor_id: string;
  session_id: string | null;
  page_path: string;
  section: string | null;
  referrer: string;
  viewed_at: string;
}

export type ContactMessageStatus = "unread" | "read" | "archived";

export interface ContactMessageRecord {
  id: string;
  visitor_id: string | null;
  full_name: string;
  email: string;
  organization: string | null;
  subject: string;
  message: string;
  status: ContactMessageStatus;
  ip_hash: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdminNotificationRecord {
  id: string;
  type: "identified_visitor" | "contact_message" | "system";
  title: string;
  body: string;
  metadata: Record<string, unknown>;
  is_read: boolean;
  created_at: string;
}

export interface PortfolioSettingsRecord {
  id: string;
  open_to_opportunities: boolean;
  email_notifications_enabled: boolean;
  visitor_greeting_enabled: boolean;
  auto_reply_enabled: boolean;
  admin_display_name: string;
  custom_headline: string | null;
  custom_cgpa: string | null;
  updated_at: string;
}
