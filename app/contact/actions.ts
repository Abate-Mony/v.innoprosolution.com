"use server";

import { site } from "@/lib/site";

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Sends enquiries to your inbox via Resend (https://resend.com, free tier).
 * Set these in Vercel → Project → Settings → Environment Variables:
 *   RESEND_API_KEY   your Resend API key
 *   CONTACT_TO       the inbox that receives enquiries (defaults to site.email)
 *   CONTACT_FROM     a sender on a domain you verified in Resend,
 *                    e.g. "Portfolio <hello@innoprosolution.com>"
 */
export async function sendEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // honeypot: bots fill hidden fields
  if (formData.get("company_website")) return { ok: true, message: "Thanks!" };

  const get = (k: string) => String(formData.get(k) ?? "").trim().slice(0, 4000);
  const data = {
    name: get("name"),
    email: get("email"),
    type: get("type"),
    budget: get("budget"),
    deadline: get("deadline"),
    footage: get("footage"),
    message: get("message"),
  };

  const errors: ContactState["errors"] = {};
  if (data.name.length < 2) errors.name = "Please add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Please add a valid email.";
  if (data.message.length < 10) errors.message = "Tell me a little about the project.";
  if (Object.keys(errors).length) return { ok: false, message: "Please fix the highlighted fields.", errors };

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("RESEND_API_KEY not set. Enquiry not emailed:", data);
    return { ok: false, message: `The form isn’t connected yet. Please email ${site.email} directly.` };
  }

  const rows = Object.entries(data)
    .filter(([, v]) => v)
    .map(([k, v]) => `<p><strong>${esc(k)}:</strong><br>${esc(v).replace(/\n/g, "<br>")}</p>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? site.email],
      reply_to: data.email,
      subject: `New enquiry from ${data.name}${data.type ? ` (${data.type})` : ""}`,
      html: rows,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return { ok: false, message: `Something went wrong sending that. Please email ${site.email} directly.` };
  }
  return { ok: true, message: "Thanks! Your message is in. I’ll get back to you within 24 hours." };
}
