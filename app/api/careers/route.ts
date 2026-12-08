import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  careerApplicationSchema,
  validateResumeFile,
} from "@/lib/careers-schema";
import { siteConfig } from "@/lib/site";

// Sliding-window in-memory IP rate limit (5 applications per 15 minutes)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many applications submitted. Please wait a few minutes.",
      },
      { status: 429 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid form submission." },
      { status: 400 }
    );
  }

  const honeypot = String(formData.get("website") ?? "").trim();
  const reference = `CR-${new Date().getFullYear()}-${Math.floor(
    1000 + Math.random() * 9000
  )}`;

  if (honeypot.length > 0) {
    return NextResponse.json({ ok: true, reference });
  }

  const parsed = careerApplicationSchema.safeParse({
    role: String(formData.get("role") ?? ""),
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    experience: String(formData.get("experience") ?? ""),
    note: String(formData.get("note") ?? ""),
    website: honeypot,
  });

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        error: firstIssue?.message || "Please check all required fields.",
      },
      { status: 400 }
    );
  }

  const resumeEntry = formData.get("resume");
  let attachments: { filename: string; content: Buffer }[] | undefined;

  if (resumeEntry instanceof File && resumeEntry.size > 0) {
    const fileError = validateResumeFile(resumeEntry);
    if (fileError) {
      return NextResponse.json(
        { ok: false, error: fileError },
        { status: 400 }
      );
    }
    const buf = Buffer.from(await resumeEntry.arrayBuffer());
    attachments = [{ filename: resumeEntry.name, content: buf }];
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const careersToEmail =
    process.env.CAREERS_TO_EMAIL || process.env.QUOTE_TO_EMAIL;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || `${siteConfig.name} <onboarding@resend.dev>`;

  if (!resendApiKey || !careersToEmail) {
    return NextResponse.json(
      {
        ok: false,
        error: `Online applications are not configured yet. Please send your resume directly to ${siteConfig.contact.email}.`,
      },
      { status: 500 }
    );
  }

  const resend = new Resend(resendApiKey);
  const data = parsed.data;

  try {
    const sendResult = await resend.emails.send({
      from: fromEmail,
      to: careersToEmail,
      replyTo: data.email,
      subject: `[${reference}] Job Application — ${data.role} (${data.name})`,
      html: `
        <h2>New Job Application (${escapeHtml(reference)})</h2>
        <table cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
          <tr><td><strong>Reference</strong></td><td>${escapeHtml(reference)}</td></tr>
          <tr><td><strong>Role</strong></td><td>${escapeHtml(data.role)}</td></tr>
          <tr><td><strong>Applicant Name</strong></td><td>${escapeHtml(data.name)}</td></tr>
          <tr><td><strong>Email</strong></td><td>${escapeHtml(data.email)}</td></tr>
          <tr><td><strong>Phone</strong></td><td>${escapeHtml(data.phone)}</td></tr>
          <tr><td><strong>Experience</strong></td><td>${escapeHtml(data.experience)}</td></tr>
          <tr><td><strong>Resume Attached</strong></td><td>${attachments ? escapeHtml(attachments[0].filename) : "No"}</td></tr>
        </table>
        ${data.note ? `<h3>Additional Note</h3><p style="white-space:pre-wrap;font-family:sans-serif;">${escapeHtml(data.note)}</p>` : ""}
      `,
      attachments,
    });

    if (sendResult.error) {
      throw new Error(sendResult.error.message);
    }

    return NextResponse.json({ ok: true, reference });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Unable to submit right now. Please email your resume to ${siteConfig.contact.email}.`,
      },
      { status: 500 }
    );
  }
}
