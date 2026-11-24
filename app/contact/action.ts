"use server";

import { z } from "zod";
import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  type: z.enum(["hire", "work"]),
  message: z.string().min(10, "Message must be at least 10 characters"),
  // Honeypot — should be empty
  website: z.string().optional(),
});

export type ContactFormState = {
  errors?: {
    name?: string[];
    email?: string[];
    type?: string[];
    message?: string[];
    website?: string[];
    form?: string[];
  };
  message?: string;
  success?: boolean;
};

const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return true;
  }
  if (record.count >= RATE_LIMIT_MAX) return false;
  record.count++;
  return true;
}

export async function submitContact(
  prevState: ContactFormState | null,
  formData: FormData
): Promise<ContactFormState> {
  const website = formData.get("website");
  if (website && website.toString().length > 0) {
    // Honeypot filled — silently succeed (spam trap)
    return { success: true, message: "Thanks for your message." };
  }

  // Basic rate limit by IP (best effort; forwarded header if behind proxy)
  const ip =
    (formData.get("x-forwarded-for") as string)?.split(",")[0]?.trim() ||
    "unknown";
  if (!checkRateLimit(ip)) {
    return { errors: { form: ["Too many submissions. Try again later."] } };
  }

  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    type: formData.get("type"),
    message: formData.get("message"),
    website: formData.get("website"),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const { name, email, type, message } = parsed.data;

  const resend = new Resend(process.env.RESEND_API_KEY);
  const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.email;

  try {
    await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: [toEmail],
      subject: `Contact: ${type === "hire" ? "Hire me" : "Work with me"} — ${name}`,
      text: `
Name: ${name}
Email: ${email}
Type: ${type === "hire" ? "Hire me (full-time)" : "Work with me (fractional/project)"}

Message:
${message}
      `,
      replyTo: email,
    });
  } catch {
    return {
      errors: { form: ["Failed to send message. Please try again or email directly."] },
    };
  }

  return {
    success: true,
    message: "Thanks — your message was sent. I'll get back to you soon.",
  };
}