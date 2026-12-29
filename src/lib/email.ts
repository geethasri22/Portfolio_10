import { Resend } from "resend";
import { getResendEnv, getSiteUrl } from "@/lib/env";
import { escapeHtml } from "@/lib/security";

export interface EmailDispatchResult {
  sent: boolean;
  skippedReason?: string;
  error?: string;
  id?: string;
}

interface VisitorNotificationPayload {
  kind: "identified_visitor" | "contact_message";
  visitorName: string;
  visitorEmail?: string | null;
  organization?: string | null;
  visitedPage?: string | null;
  subject?: string | null;
  message?: string | null;
  reason?: string | null;
  timestampIso: string;
}

export async function sendOwnerNotificationEmail(
  payload: VisitorNotificationPayload
): Promise<EmailDispatchResult> {
  const { apiKey, fromEmail, contactEmail, configured } = getResendEnv();
  if (!configured) {
    return {
      sent: false,
      skippedReason: "RESEND_API_KEY is not configured.",
    };
  }

  const resend = new Resend(apiKey);
  const adminUrl = `${getSiteUrl()}/admin`;

  const subjectLine =
    payload.kind === "contact_message"
      ? `New Portfolio Enquiry – ${payload.subject || payload.visitorName}`
      : `New Portfolio Visitor – ${payload.visitorName}`;

  const safeName = escapeHtml(payload.visitorName);
  const safeEmail = escapeHtml(payload.visitorEmail || "Not provided");
  const safeOrg = escapeHtml(payload.organization || "Not provided");
  const safePage = escapeHtml(payload.visitedPage || "/");
  const safeReason = escapeHtml(payload.reason || "Not specified");
  const safeSubject = escapeHtml(payload.subject || "");
  const safeMessage = escapeHtml(payload.message || "");
  const safeTime = escapeHtml(new Date(payload.timestampIso).toUTCString());

  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; background:#06020B; color:#D5C5DC; padding:28px; border-radius:16px; border:1px solid #291153; max-width:620px; margin:0 auto;">
      <div style="font-size:12px; letter-spacing:2px; text-transform:uppercase; color:#A452A1; margin-bottom:8px;">
        Geetha Sri Singireddy · Portfolio Alert
      </div>
      <h2 style="margin:0 0 18px; color:#FFFFFF; font-size:22px;">
        ${payload.kind === "contact_message" ? "New Contact Form Enquiry" : "New Identified Portfolio Visitor"}
      </h2>
      <table style="width:100%; border-collapse:collapse; background:#120722; border-radius:12px; overflow:hidden; margin-bottom:20px;">
        <tr><td style="padding:10px 14px; color:#A452A1; width:150px; border-bottom:1px solid #291153;">Visitor Name</td><td style="padding:10px 14px; color:#FFFFFF; border-bottom:1px solid #291153;">${safeName}</td></tr>
        <tr><td style="padding:10px 14px; color:#A452A1; border-bottom:1px solid #291153;">Email</td><td style="padding:10px 14px; color:#FFFFFF; border-bottom:1px solid #291153;">${safeEmail}</td></tr>
        <tr><td style="padding:10px 14px; color:#A452A1; border-bottom:1px solid #291153;">Organization</td><td style="padding:10px 14px; color:#FFFFFF; border-bottom:1px solid #291153;">${safeOrg}</td></tr>
        <tr><td style="padding:10px 14px; color:#A452A1; border-bottom:1px solid #291153;">Visited Page</td><td style="padding:10px 14px; color:#FFFFFF; border-bottom:1px solid #291153;">${safePage}</td></tr>
        ${payload.reason ? `<tr><td style="padding:10px 14px; color:#A452A1; border-bottom:1px solid #291153;">Reason</td><td style="padding:10px 14px; color:#FFFFFF; border-bottom:1px solid #291153;">${safeReason}</td></tr>` : ""}
        ${payload.subject ? `<tr><td style="padding:10px 14px; color:#A452A1; border-bottom:1px solid #291153;">Subject</td><td style="padding:10px 14px; color:#FFFFFF; border-bottom:1px solid #291153;">${safeSubject}</td></tr>` : ""}
        <tr><td style="padding:10px 14px; color:#A452A1;">Visit Time</td><td style="padding:10px 14px; color:#FFFFFF;">${safeTime}</td></tr>
      </table>
      ${
        safeMessage
          ? `<div style="background:#16092B; border-left:3px solid #A452A1; padding:14px 16px; border-radius:8px; margin-bottom:20px; color:#F3ECF7; white-space:pre-wrap;">${safeMessage}</div>`
          : ""
      }
      <a href="${escapeHtml(adminUrl)}" style="display:inline-block; background:linear-gradient(135deg,#5521A0,#A452A1); color:#FFFFFF; text-decoration:none; padding:12px 20px; border-radius:10px; font-weight:600; font-size:14px;">
        Open Admin Dashboard →
      </a>
    </div>
  `;

  try {
    const response = await resend.emails.send({
      from: fromEmail,
      to: contactEmail,
      replyTo: payload.visitorEmail || undefined,
      subject: subjectLine,
      html,
    });

    if (response.error) {
      return { sent: false, error: response.error.message };
    }
    return { sent: true, id: response.data?.id };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Failed to send email.",
    };
  }
}

export async function sendVisitorAcknowledgementEmail(params: {
  visitorName: string;
  visitorEmail: string;
  subject: string;
}): Promise<EmailDispatchResult> {
  const { apiKey, fromEmail, contactEmail, configured } = getResendEnv();
  if (!configured) {
    return { sent: false, skippedReason: "RESEND_API_KEY is not configured." };
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(params.visitorName);
  const safeSubject = escapeHtml(params.subject);

  try {
    const response = await resend.emails.send({
      from: fromEmail,
      to: params.visitorEmail,
      replyTo: contactEmail,
      subject: `Thank you for reaching out – Geetha Sri Singireddy`,
      html: `
        <div style="font-family:'Segoe UI', Arial, sans-serif; background:#06020B; color:#D5C5DC; padding:28px; border-radius:16px; border:1px solid #291153; max-width:580px; margin:0 auto;">
          <div style="font-size:12px; letter-spacing:2px; text-transform:uppercase; color:#A452A1; margin-bottom:8px;">
            GSS · Portfolio Confirmation
          </div>
          <h2 style="color:#FFFFFF; margin:0 0 14px;">Hello ${safeName},</h2>
          <p style="line-height:1.7; color:#D5C5DC;">
            Thank you for reaching out regarding <strong style="color:#FFFFFF;">${safeSubject}</strong>.
            Your message has been received and I will respond to you soon.
          </p>
          <p style="line-height:1.7; color:#D5C5DC; margin-top:16px;">
            Warm regards,<br/>
            <strong style="color:#FFFFFF;">Geetha Sri Singireddy</strong><br/>
            <span style="color:#A452A1; font-size:13px;">AI & Machine Learning Undergraduate · Software Developer</span>
          </p>
        </div>
      `,
    });

    if (response.error) {
      return { sent: false, error: response.error.message };
    }
    return { sent: true, id: response.data?.id };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Failed to send acknowledgement email.",
    };
  }
}
