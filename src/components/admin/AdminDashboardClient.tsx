"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  Archive,
  BarChart3,
  Bell,
  Check,
  CheckCheck,
  Clock,
  Eye,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  MailOpen,
  Radio,
  RefreshCw,
  Settings,
  ShieldCheck,
  Trash2,
  UserCheck,
  Users,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type {
  AdminNotificationRecord,
  ContactMessageRecord,
  ContactMessageStatus,
  PageViewRecord,
  PortfolioSettingsRecord,
  VisitorRecord,
  VisitorSessionRecord,
} from "@/types/database";

type TabId =
  | "overview"
  | "activity"
  | "inbox"
  | "analytics"
  | "notifications"
  | "settings";

interface AdminDashboardClientProps {
  adminEmail: string;
  initialData: {
    visitors: VisitorRecord[];
    sessions: VisitorSessionRecord[];
    pageViews: PageViewRecord[];
    contactMessages: ContactMessageRecord[];
    notifications: AdminNotificationRecord[];
    settings: PortfolioSettingsRecord | null;
  };
}

function formatDateTime(iso: string) {
  try {
    return new Date(iso).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

function formatDuration(seconds: number) {
  if (!seconds || seconds < 60) return `${seconds || 0}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}s`;
}

export function AdminDashboardClient({
  adminEmail,
  initialData,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [realtimeStatus, setRealtimeStatus] = useState<
    "connecting" | "connected" | "offline"
  >("connecting");
  const [refreshing, setRefreshing] = useState(false);

  const [visitors, setVisitors] = useState<VisitorRecord[]>(initialData.visitors);
  const [sessions, setSessions] = useState<VisitorSessionRecord[]>(
    initialData.sessions
  );
  const [pageViews, setPageViews] = useState<PageViewRecord[]>(
    initialData.pageViews
  );
  const [messages, setMessages] = useState<ContactMessageRecord[]>(
    initialData.contactMessages
  );
  const [notifications, setNotifications] = useState<AdminNotificationRecord[]>(
    initialData.notifications
  );
  const [settings, setSettings] = useState<PortfolioSettingsRecord>(
    initialData.settings || {
      id: "default",
      open_to_opportunities: true,
      email_notifications_enabled: true,
      visitor_greeting_enabled: true,
      auto_reply_enabled: true,
      admin_display_name: "Geetha Sri Singireddy",
      custom_headline: null,
      custom_cgpa: "8.69/10",
      updated_at: new Date().toISOString(),
    }
  );

  const [inboxFilter, setInboxFilter] = useState<"all" | ContactMessageStatus>(
    "all"
  );
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(
    initialData.contactMessages[0]?.id ?? null
  );
  const [analyticsRange, setAnalyticsRange] = useState<
    "daily" | "weekly" | "monthly"
  >("daily");
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsFeedback, setSettingsFeedback] = useState<string | null>(null);

  const reloadOverview = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      if (!res.ok) return;
      const data = (await res.json()) as AdminDashboardClientProps["initialData"];
      setVisitors(data.visitors);
      setSessions(data.sessions);
      setPageViews(data.pageViews);
      setMessages(data.contactMessages);
      setNotifications(data.notifications);
      if (data.settings) setSettings(data.settings);
    } finally {
      setRefreshing(false);
    }
  }, [router]);

  // Real-time Supabase subscriptions across private tables
  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setRealtimeStatus("offline");
      return;
    }

    const channel = supabase
      .channel("admin-live-board")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "visitors" },
        () => {
          void reloadOverview();
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "visitor_sessions" },
        () => {
          void reloadOverview();
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "page_views" },
        () => {
          void reloadOverview();
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "contact_messages" },
        () => {
          void reloadOverview();
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "admin_notifications" },
        () => {
          void reloadOverview();
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          setRealtimeStatus("connected");
        } else if (status === "CLOSED" || status === "CHANNEL_ERROR") {
          setRealtimeStatus("offline");
        }
      });

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [reloadOverview]);

  const metrics = useMemo(() => {
    const totalVisits = visitors.reduce(
      (acc, v) => acc + (v.total_visits || 1),
      0
    );
    const uniqueVisitors = visitors.length;
    const identifiedVisitors = visitors.filter((v) => v.is_identified).length;
    const totalMessages = messages.length;
    const unreadMessages = messages.filter((m) => m.status === "unread").length;
    const unreadNotifications = notifications.filter((n) => !n.is_read).length;

    return {
      totalVisits,
      uniqueVisitors,
      identifiedVisitors,
      totalMessages,
      unreadMessages,
      unreadNotifications,
    };
  }, [visitors, messages, notifications]);

  const sessionMapByVisitor = useMemo(() => {
    const map = new Map<string, VisitorSessionRecord>();
    for (const s of sessions) {
      if (!map.has(s.visitor_id)) {
        map.set(s.visitor_id, s);
      }
    }
    return map;
  }, [sessions]);

  const analyticsBreakdown = useMemo(() => {
    // 1. Page / Section counts
    const pageCounts = new Map<string, number>();
    for (const pv of pageViews) {
      const key = pv.section ? `${pv.page_path}#${pv.section}` : pv.page_path;
      pageCounts.set(key, (pageCounts.get(key) || 0) + 1);
    }
    const topPages = Array.from(pageCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 7);

    // 2. Referral sources
    const refCounts = new Map<string, number>();
    for (const s of sessions) {
      const key = s.referrer || "Direct";
      refCounts.set(key, (refCounts.get(key) || 0) + 1);
    }
    const topReferrers = Array.from(refCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    // 3. Device distribution
    const deviceCounts = new Map<string, number>();
    for (const v of visitors) {
      const key = v.device_category || "unknown";
      deviceCounts.set(key, (deviceCounts.get(key) || 0) + 1);
    }
    const devices = Array.from(deviceCounts.entries()).sort(
      (a, b) => b[1] - a[1]
    );

    // 4. Time series buckets (Daily: last 7 days, Weekly: last 6 weeks, Monthly: last 6 months)
    const now = new Date();
    const buckets: Array<{ label: string; count: number }> = [];

    if (analyticsRange === "daily") {
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(now.getDate() - i);
        const key = d.toISOString().slice(0, 10);
        const label = d.toLocaleDateString("en-IN", {
          month: "short",
          day: "numeric",
        });
        const count = pageViews.filter(
          (pv) => pv.viewed_at.slice(0, 10) === key
        ).length;
        buckets.push({ label, count });
      }
    } else if (analyticsRange === "weekly") {
      for (let w = 5; w >= 0; w--) {
        const end = new Date(now);
        end.setDate(now.getDate() - w * 7);
        const start = new Date(end);
        start.setDate(end.getDate() - 6);
        const label = `${start.toLocaleDateString("en-IN", {
          month: "short",
          day: "numeric",
        })}`;
        const count = pageViews.filter((pv) => {
          const t = new Date(pv.viewed_at).getTime();
          return t >= start.setHours(0, 0, 0, 0) && t <= end.setHours(23, 59, 59, 999);
        }).length;
        buckets.push({ label, count });
      }
    } else {
      for (let m = 5; m >= 0; m--) {
        const d = new Date(now.getFullYear(), now.getMonth() - m, 1);
        const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
          2,
          "0"
        )}`;
        const label = d.toLocaleDateString("en-IN", { month: "short" });
        const count = pageViews.filter(
          (pv) => pv.viewed_at.slice(0, 7) === ym
        ).length;
        buckets.push({ label, count });
      }
    }

    const maxBucket = Math.max(1, ...buckets.map((b) => b.count));

    return { topPages, topReferrers, devices, buckets, maxBucket };
  }, [pageViews, sessions, visitors, analyticsRange]);

  const filteredMessages = useMemo(() => {
    if (inboxFilter === "all") return messages;
    return messages.filter((m) => m.status === inboxFilter);
  }, [messages, inboxFilter]);

  const activeMessage = useMemo(
    () =>
      filteredMessages.find((m) => m.id === selectedMessageId) ||
      filteredMessages[0] ||
      null,
    [filteredMessages, selectedMessageId]
  );

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  };

  const handleMessageStatus = async (
    id: string,
    status: ContactMessageStatus
  ) => {
    const res = await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status } : m))
      );
    }
  };

  const handleDeleteMessage = async (id: string) => {
    const res = await fetch(`/api/admin/messages/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
      if (selectedMessageId === id) setSelectedMessageId(null);
    }
  };

  const handleDeleteVisitor = async (id: string) => {
    const res = await fetch(`/api/admin/visitors/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setVisitors((prev) => prev.filter((v) => v.id !== id));
    }
  };

  const handleMarkNotificationsRead = async (id?: string) => {
    const res = await fetch("/api/admin/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(id ? { id } : { markAllRead: true }),
    });
    if (res.ok) {
      setNotifications((prev) =>
        prev.map((n) => (id && n.id !== id ? n : { ...n, is_read: true }))
      );
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setSettingsSaving(true);
    setSettingsFeedback(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          open_to_opportunities: settings.open_to_opportunities,
          email_notifications_enabled: settings.email_notifications_enabled,
          visitor_greeting_enabled: settings.visitor_greeting_enabled,
          auto_reply_enabled: settings.auto_reply_enabled,
          admin_display_name: settings.admin_display_name,
          custom_headline: settings.custom_headline || null,
          custom_cgpa: settings.custom_cgpa || null,
        }),
      });
      if (!res.ok) {
        setSettingsFeedback("Failed to save settings.");
        return;
      }
      setSettingsFeedback("Portfolio settings updated successfully.");
    } finally {
      setSettingsSaving(false);
    }
  };

  const tabs: Array<{
    id: TabId;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "activity", label: "Live Activity", icon: Activity },
    {
      id: "inbox",
      label: "Contact Inbox",
      icon: Inbox,
      badge: metrics.unreadMessages,
    },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    {
      id: "notifications",
      label: "Notifications",
      icon: Bell,
      badge: metrics.unreadNotifications,
    },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#06020B] text-[#D5C5DC]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#D5C5DC]/10 bg-[#06020B]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A452A1]/45 bg-gradient-to-br from-[#291153] to-[#5521A0] font-serif text-base font-bold text-white">
              GSS
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-xl font-semibold text-white">
                  Admin Command Center
                </h1>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                    realtimeStatus === "connected"
                      ? "border border-emerald-500/35 bg-emerald-950/40 text-emerald-300"
                      : realtimeStatus === "connecting"
                      ? "border border-amber-500/35 bg-amber-950/40 text-amber-200"
                      : "border border-rose-500/35 bg-rose-950/40 text-rose-200"
                  }`}
                >
                  <Radio className="h-3 w-3" />
                  {realtimeStatus === "connected"
                    ? "Realtime Live"
                    : realtimeStatus === "connecting"
                    ? "Connecting"
                    : "Polling"}
                </span>
              </div>
              <p className="text-xs text-[#D5C5DC]/65">Signed in as {adminEmail}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void reloadOverview()}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D5C5DC]/15 bg-[#291153]/40 px-3 py-2 text-xs font-medium text-white transition hover:border-[#A452A1]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D5C5DC]/15 px-3 py-2 text-xs font-medium text-[#D5C5DC] transition hover:border-[#A452A1] hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Site
            </Link>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#A9403E]/40 bg-[#602A3A]/40 px-3 py-2 text-xs font-medium text-white transition hover:bg-[#A9403E]/70"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 pb-3 sm:px-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition ${
                  active
                    ? "bg-gradient-to-r from-[#5521A0] to-[#A452A1] text-white shadow"
                    : "text-[#D5C5DC]/75 hover:bg-[#291153]/40 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
                {typeof tab.badge === "number" && tab.badge > 0 && (
                  <span className="rounded-full bg-[#A9403E] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
              {[
                { label: "Total Visits", value: metrics.totalVisits, icon: Eye },
                {
                  label: "Unique Visitors",
                  value: metrics.uniqueVisitors,
                  icon: Users,
                },
                {
                  label: "Identified Visitors",
                  value: metrics.identifiedVisitors,
                  icon: UserCheck,
                },
                {
                  label: "Contact Messages",
                  value: metrics.totalMessages,
                  icon: Mail,
                },
                {
                  label: "Unread Enquiries",
                  value: metrics.unreadMessages,
                  icon: Bell,
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="glass-panel rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#D5C5DC]/70">
                        {card.label}
                      </span>
                      <Icon className="h-4 w-4 text-[#A452A1]" />
                    </div>
                    <p className="mt-2 font-serif text-3xl font-semibold text-white">
                      {card.value}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Recent Enquiries */}
              <div className="glass-panel rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl font-semibold text-white">
                    Recent Enquiries
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("inbox")}
                    className="font-mono text-xs text-[#A452A1] hover:underline"
                  >
                    Open Inbox →
                  </button>
                </div>
                <div className="mt-4 space-y-3">
                  {messages.slice(0, 5).map((msg) => (
                    <div
                      key={msg.id}
                      className="rounded-2xl border border-[#D5C5DC]/10 bg-[#06020B]/70 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-white">
                          {msg.full_name}
                        </p>
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${
                            msg.status === "unread"
                              ? "bg-[#A9403E]/80 text-white"
                              : "bg-[#291153] text-[#D5C5DC]/80"
                          }`}
                        >
                          {msg.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#A452A1]">
                        {msg.subject}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-[#D5C5DC]/75">
                        {msg.message}
                      </p>
                    </div>
                  ))}
                  {messages.length === 0 && (
                    <p className="py-6 text-center text-xs text-[#D5C5DC]/60">
                      No contact enquiries recorded yet.
                    </p>
                  )}
                </div>
              </div>

              {/* Recent Visitors */}
              <div className="glass-panel rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl font-semibold text-white">
                    Latest Visitor Activity
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("activity")}
                    className="font-mono text-xs text-[#A452A1] hover:underline"
                  >
                    View All →
                  </button>
                </div>
                <div className="mt-4 space-y-3">
                  {visitors.slice(0, 5).map((v) => (
                    <div
                      key={v.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#D5C5DC]/10 bg-[#06020B]/70 p-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">
                            {v.is_identified && v.name
                              ? v.name
                              : `Anonymous (${v.anonymous_id.slice(0, 8)})`}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                              v.is_identified
                                ? "bg-emerald-950/60 text-emerald-300"
                                : "bg-[#291153] text-[#D5C5DC]/70"
                            }`}
                          >
                            {v.is_identified ? "Identified" : "Anonymous"}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#D5C5DC]/70">
                          {v.organization ? `${v.organization} · ` : ""}
                          {v.latest_page} · {v.device_category} ({v.browser_category})
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-[#D5C5DC]/60">
                        {formatDateTime(v.last_visit_at)}
                      </span>
                    </div>
                  ))}
                  {visitors.length === 0 && (
                    <p className="py-6 text-center text-xs text-[#D5C5DC]/60">
                      No visitor activity logged yet.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LIVE ACTIVITY TAB */}
        {activeTab === "activity" && (
          <div className="glass-panel overflow-hidden rounded-3xl">
            <div className="border-b border-[#D5C5DC]/10 px-6 py-5">
              <h2 className="font-serif text-2xl font-semibold text-white">
                Live Visitor Activity
              </h2>
              <p className="mt-1 text-xs text-[#D5C5DC]/70">
                Real-time stream of anonymous sessions and voluntarily identified
                visitors stored in Supabase.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#D5C5DC]/10 bg-[#06020B]/70 font-mono uppercase tracking-wider text-[#A452A1]">
                  <tr>
                    <th className="px-5 py-3.5">Visitor</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Organization / Reason</th>
                    <th className="px-5 py-3.5">Latest Page</th>
                    <th className="px-5 py-3.5">Device / Duration</th>
                    <th className="px-5 py-3.5">Visits</th>
                    <th className="px-5 py-3.5">Last Seen</th>
                    <th className="px-5 py-3.5">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5C5DC]/10">
                  {visitors.map((v) => {
                    const latestSession = sessionMapByVisitor.get(v.id);
                    return (
                      <tr key={v.id} className="hover:bg-[#291153]/20">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-white">
                            {v.is_identified && v.name
                              ? v.name
                              : `Anon-${v.anonymous_id.slice(0, 8)}`}
                          </p>
                          {v.email && (
                            <p className="text-[11px] text-[#A452A1]">
                              {v.email}
                            </p>
                          )}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-2.5 py-1 font-mono text-[10px] ${
                              v.is_identified
                                ? "border border-emerald-500/35 bg-emerald-950/50 text-emerald-300"
                                : "border border-[#D5C5DC]/15 bg-[#291153]/50 text-[#D5C5DC]/80"
                            }`}
                          >
                            {v.is_identified ? "Identified" : "Anonymous"}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-[#D5C5DC]/80">
                          <p>{v.organization || "—"}</p>
                          {v.reason && (
                            <p className="text-[11px] text-[#D5C5DC]/60">
                              {v.reason}
                            </p>
                          )}
                        </td>
                        <td className="px-5 py-4 font-mono text-[#D5C5DC]">
                          {v.latest_page}
                        </td>
                        <td className="px-5 py-4 text-[#D5C5DC]/80">
                          <p className="capitalize">
                            {v.device_category} · {v.browser_category}
                          </p>
                          <p className="flex items-center gap-1 text-[11px] text-[#D5C5DC]/60">
                            <Clock className="h-3 w-3" />
                            {formatDuration(latestSession?.duration_seconds || 0)}
                          </p>
                        </td>
                        <td className="px-5 py-4 font-mono text-white">
                          {v.total_visits}
                        </td>
                        <td className="px-5 py-4 text-[#D5C5DC]/75">
                          {formatDateTime(v.last_visit_at)}
                        </td>
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => void handleDeleteVisitor(v.id)}
                            aria-label="Delete visitor record"
                            className="rounded-lg border border-[#A9403E]/40 p-1.5 text-[#A9403E] transition hover:bg-[#A9403E] hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {visitors.length === 0 && (
                    <tr>
                      <td
                        colSpan={8}
                        className="px-5 py-10 text-center text-[#D5C5DC]/60"
                      >
                        No visitor records yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CONTACT INBOX TAB */}
        {activeTab === "inbox" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="glass-panel rounded-3xl p-5 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-xl font-semibold text-white">
                  Enquiries
                </h2>
                <div className="flex gap-1">
                  {(["all", "unread", "read", "archived"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setInboxFilter(f)}
                      className={`rounded-lg px-2.5 py-1 font-mono text-[10px] uppercase transition ${
                        inboxFilter === f
                          ? "bg-[#5521A0] text-white"
                          : "text-[#D5C5DC]/70 hover:text-white"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {filteredMessages.map((msg) => {
                  const selected = activeMessage?.id === msg.id;
                  return (
                    <button
                      key={msg.id}
                      type="button"
                      onClick={() => setSelectedMessageId(msg.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition ${
                        selected
                          ? "border-[#A452A1] bg-[#291153]/60"
                          : "border-[#D5C5DC]/10 bg-[#06020B]/65 hover:border-[#A452A1]/40"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white">
                          {msg.full_name}
                        </span>
                        {msg.status === "unread" && (
                          <span className="h-2 w-2 rounded-full bg-[#A9403E]" />
                        )}
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#A452A1]">
                        {msg.subject}
                      </p>
                      <p className="mt-1 line-clamp-1 text-[11px] text-[#D5C5DC]/65">
                        {msg.message}
                      </p>
                    </button>
                  );
                })}
                {filteredMessages.length === 0 && (
                  <p className="py-8 text-center text-xs text-[#D5C5DC]/60">
                    No messages in this view.
                  </p>
                )}
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
              {activeMessage ? (
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D5C5DC]/10 pb-5">
                    <div>
                      <span className="rounded-full border border-[#A452A1]/40 bg-[#291153]/60 px-3 py-0.5 font-mono text-[10px] uppercase text-white">
                        {activeMessage.status}
                      </span>
                      <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                        {activeMessage.subject}
                      </h3>
                      <p className="mt-1 text-sm text-[#D5C5DC]">
                        From{" "}
                        <strong className="text-white">
                          {activeMessage.full_name}
                        </strong>{" "}
                        ({activeMessage.email})
                        {activeMessage.organization
                          ? ` · ${activeMessage.organization}`
                          : ""}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#D5C5DC]/60">
                        {formatDateTime(activeMessage.created_at)}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {activeMessage.status !== "read" && (
                        <button
                          type="button"
                          onClick={() =>
                            void handleMessageStatus(activeMessage.id, "read")
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#D5C5DC]/15 bg-[#291153]/50 px-3 py-2 text-xs text-white hover:border-[#A452A1]"
                        >
                          <MailOpen className="h-3.5 w-3.5" />
                          Mark Read
                        </button>
                      )}
                      {activeMessage.status !== "archived" && (
                        <button
                          type="button"
                          onClick={() =>
                            void handleMessageStatus(activeMessage.id, "archived")
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#D5C5DC]/15 bg-[#291153]/50 px-3 py-2 text-xs text-white hover:border-[#A452A1]"
                        >
                          <Archive className="h-3.5 w-3.5" />
                          Archive
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          void handleDeleteMessage(activeMessage.id)
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#A9403E]/50 bg-[#602A3A]/40 px-3 py-2 text-xs text-white hover:bg-[#A9403E]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 whitespace-pre-wrap rounded-2xl border border-[#D5C5DC]/10 bg-[#06020B]/70 p-5 text-sm leading-relaxed text-[#D5C5DC]">
                    {activeMessage.message}
                  </div>

                  <a
                    href={`mailto:${activeMessage.email}?subject=${encodeURIComponent(
                      `Re: ${activeMessage.subject}`
                    )}`}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#5521A0] to-[#A452A1] px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    <Mail className="h-4 w-4" />
                    Reply via Email
                  </a>
                </div>
              ) : (
                <div className="flex h-64 items-center justify-center text-sm text-[#D5C5DC]/60">
                  Select a message from the inbox to view details.
                </div>
              )}
            </div>
          </div>
        )}

        {/* ANALYTICS TAB */}
        {activeTab === "analytics" && (
          <div className="space-y-6">
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-white">
                    Traffic Trends
                  </h2>
                  <p className="text-xs text-[#D5C5DC]/70">
                    Computed from stored page view timestamps.
                  </p>
                </div>
                <div className="flex rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/70 p-1">
                  {(["daily", "weekly", "monthly"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setAnalyticsRange(r)}
                      className={`rounded-lg px-3.5 py-1.5 font-mono text-xs capitalize transition ${
                        analyticsRange === r
                          ? "bg-[#5521A0] text-white"
                          : "text-[#D5C5DC]/70 hover:text-white"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid h-52 grid-cols-6 items-end gap-3 sm:grid-cols-7">
                {analyticsBreakdown.buckets.map((bucket) => {
                  const pct = Math.max(
                    6,
                    Math.round((bucket.count / analyticsBreakdown.maxBucket) * 100)
                  );
                  return (
                    <div
                      key={bucket.label}
                      className="flex h-full flex-col items-center justify-end gap-2"
                    >
                      <span className="font-mono text-xs text-white">
                        {bucket.count}
                      </span>
                      <div className="flex h-36 w-full items-end rounded-xl bg-[#06020B]/60 p-1">
                        <div
                          style={{ height: `${pct}%` }}
                          className="w-full rounded-lg bg-gradient-to-t from-[#5521A0] via-[#A452A1] to-[#A9403E] transition-all duration-500"
                        />
                      </div>
                      <span className="font-mono text-[10px] text-[#D5C5DC]/70">
                        {bucket.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Most Visited Pages */}
              <div className="glass-panel rounded-3xl p-6">
                <h3 className="font-serif text-xl font-semibold text-white">
                  Most Viewed Sections
                </h3>
                <div className="mt-4 space-y-3">
                  {analyticsBreakdown.topPages.map(([page, count]) => (
                    <div key={page} className="flex items-center justify-between text-xs">
                      <span className="font-mono text-[#D5C5DC]">{page}</span>
                      <span className="rounded-lg bg-[#291153] px-2.5 py-1 font-mono text-white">
                        {count}
                      </span>
                    </div>
                  ))}
                  {analyticsBreakdown.topPages.length === 0 && (
                    <p className="text-xs text-[#D5C5DC]/60">No page views yet.</p>
                  )}
                </div>
              </div>

              {/* Referral Sources */}
              <div className="glass-panel rounded-3xl p-6">
                <h3 className="font-serif text-xl font-semibold text-white">
                  Traffic Sources
                </h3>
                <div className="mt-4 space-y-3">
                  {analyticsBreakdown.topReferrers.map(([ref, count]) => (
                    <div key={ref} className="flex items-center justify-between text-xs">
                      <span className="truncate text-[#D5C5DC]">{ref}</span>
                      <span className="rounded-lg bg-[#291153] px-2.5 py-1 font-mono text-white">
                        {count}
                      </span>
                    </div>
                  ))}
                  {analyticsBreakdown.topReferrers.length === 0 && (
                    <p className="text-xs text-[#D5C5DC]/60">No referrals yet.</p>
                  )}
                </div>
              </div>

              {/* Devices */}
              <div className="glass-panel rounded-3xl p-6">
                <h3 className="font-serif text-xl font-semibold text-white">
                  Device Distribution
                </h3>
                <div className="mt-4 space-y-3">
                  {analyticsBreakdown.devices.map(([dev, count]) => (
                    <div key={dev} className="flex items-center justify-between text-xs">
                      <span className="capitalize text-[#D5C5DC]">{dev}</span>
                      <span className="rounded-lg bg-[#291153] px-2.5 py-1 font-mono text-white">
                        {count}
                      </span>
                    </div>
                  ))}
                  {analyticsBreakdown.devices.length === 0 && (
                    <p className="text-xs text-[#D5C5DC]/60">No device data yet.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* NOTIFICATIONS TAB */}
        {activeTab === "notifications" && (
          <div className="glass-panel rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D5C5DC]/10 pb-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-white">
                  Real-Time Notifications
                </h2>
                <p className="text-xs text-[#D5C5DC]/70">
                  Alerts for new identified visitors and contact form enquiries.
                </p>
              </div>
              {metrics.unreadNotifications > 0 && (
                <button
                  type="button"
                  onClick={() => void handleMarkNotificationsRead()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#5521A0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#A452A1]"
                >
                  <CheckCheck className="h-4 w-4" />
                  Mark All Read
                </button>
              )}
            </div>

            <div className="mt-5 space-y-3">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`flex flex-wrap items-start justify-between gap-4 rounded-2xl border p-4 ${
                    n.is_read
                      ? "border-[#D5C5DC]/10 bg-[#06020B]/55"
                      : "border-[#A452A1]/50 bg-[#291153]/45"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      {!n.is_read && (
                        <span className="h-2 w-2 rounded-full bg-[#A9403E]" />
                      )}
                      <p className="text-sm font-semibold text-white">
                        {n.title}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-[#D5C5DC]/80">{n.body}</p>
                    <p className="mt-1.5 font-mono text-[10px] text-[#D5C5DC]/55">
                      {formatDateTime(n.created_at)}
                    </p>
                  </div>

                  {!n.is_read && (
                    <button
                      type="button"
                      onClick={() => void handleMarkNotificationsRead(n.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#D5C5DC]/15 px-3 py-1.5 text-xs text-white hover:border-[#A452A1]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Mark Read
                    </button>
                  )}
                </div>
              ))}
              {notifications.length === 0 && (
                <p className="py-10 text-center text-xs text-[#D5C5DC]/60">
                  No notifications yet.
                </p>
              )}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === "settings" && (
          <form
            onSubmit={handleSaveSettings}
            className="glass-panel max-w-2xl rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#A452A1]" />
              <h2 className="font-serif text-2xl font-semibold text-white">
                Portfolio &amp; Notification Settings
              </h2>
            </div>

            <div className="mt-6 space-y-4">
              {[
                {
                  key: "open_to_opportunities" as const,
                  label: 'Display "Open to Opportunities" status in Hero',
                },
                {
                  key: "visitor_greeting_enabled" as const,
                  label: 'Enable optional "Say Hello" visitor greeting widget',
                },
                {
                  key: "email_notifications_enabled" as const,
                  label:
                    "Send real-time Resend email alerts to owner on enquiries & identifications",
                },
                {
                  key: "auto_reply_enabled" as const,
                  label: "Send acknowledgement email to visitors after contact form submission",
                },
              ].map((toggle) => (
                <label
                  key={toggle.key}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#D5C5DC]/10 bg-[#06020B]/70 px-4 py-3.5 text-sm text-[#D5C5DC]"
                >
                  <span>{toggle.label}</span>
                  <input
                    type="checkbox"
                    checked={settings[toggle.key]}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        [toggle.key]: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-[#A452A1]"
                  />
                </label>
              ))}

              <div className="pt-2">
                <label className="mb-1.5 block text-xs font-medium text-[#D5C5DC]">
                  Admin Display Name
                </label>
                <input
                  type="text"
                  value={settings.admin_display_name}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      admin_display_name: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/80 px-4 py-2.5 text-sm text-white outline-none focus:border-[#A452A1]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D5C5DC]">
                  Custom Hero Headline Override (leave empty for default)
                </label>
                <input
                  type="text"
                  value={settings.custom_headline || ""}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      custom_headline: e.target.value,
                    }))
                  }
                  placeholder="AI & Machine Learning Undergraduate | Software Developer | Generative AI Enthusiast"
                  className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/80 px-4 py-2.5 text-sm text-white placeholder-[#D5C5DC]/35 outline-none focus:border-[#A452A1]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D5C5DC]">
                  CGPA Override
                </label>
                <input
                  type="text"
                  value={settings.custom_cgpa || ""}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      custom_cgpa: e.target.value,
                    }))
                  }
                  placeholder="8.69/10"
                  className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/80 px-4 py-2.5 text-sm text-white outline-none focus:border-[#A452A1]"
                />
              </div>

              {settingsFeedback && (
                <p className="text-xs text-emerald-300">{settingsFeedback}</p>
              )}

              <button
                type="submit"
                disabled={settingsSaving}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#5521A0] to-[#A452A1] px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
              >
                {settingsSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Settings"
                )}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
