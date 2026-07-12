"use server";

import { headers } from "next/headers";

import { bookingSchema } from "@/lib/validations/booking";
import { isRateLimited } from "@/lib/rateLimit";
import { sendAdminNotification, sendClientConfirmation } from "@/lib/email/resend";
import { escapeHtml } from "@/lib/utils";
import { writeClient } from "@/sanity/lib/client";
import { isSanityConfigured } from "@/sanity/env";
import type { ActionResult } from "@/lib/actions/types";

export async function submitBooking(input: unknown): Promise<ActionResult> {
  const parsed = bookingSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Datele introduse nu sunt valide. Verifică formularul și încearcă din nou.",
    };
  }
  const data = parsed.data;

  // Honeypot: real users never fill this hidden field. Pretend success so bots
  // don't learn their submission was rejected.
  if (data.website) {
    return { ok: true };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(`booking:${ip}`)) {
    return {
      ok: false,
      error:
        "Ai trimis prea multe cereri într-un interval scurt. Te rugăm să încerci din nou mai târziu.",
    };
  }

  if (isSanityConfigured && process.env.SANITY_API_WRITE_TOKEN) {
    try {
      await writeClient.create({
        _type: "formSubmission",
        type: "programare",
        name: data.name,
        phone: data.phone,
        email: data.email || undefined,
        serviceOrCourse: data.service,
        preferredDate: [data.preferredDate, data.preferredTime].filter(Boolean).join(" "),
        message: data.message || "",
        status: "nou",
        submittedAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error("[booking] Nu s-a putut salva cererea în Sanity:", error);
    }
  }

  const html = `
    <h2>Solicitare programare nouă</h2>
    <p><strong>Nume:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Telefon:</strong> ${escapeHtml(data.phone)}</p>
    ${data.email ? `<p><strong>Email:</strong> ${escapeHtml(data.email)}</p>` : ""}
    <p><strong>Serviciu:</strong> ${escapeHtml(data.service)}</p>
    <p><strong>Data dorită:</strong> ${escapeHtml(data.preferredDate)} ${escapeHtml(data.preferredTime || "")}</p>
    ${data.message ? `<p><strong>Mesaj:</strong> ${escapeHtml(data.message)}</p>` : ""}
  `.trim();

  const result = await sendAdminNotification({
    subject: `Programare nouă — ${data.name}`,
    html,
    replyTo: data.email || undefined,
  });

  if (data.email) {
    await sendClientConfirmation({
      to: data.email,
      subject: "Am primit solicitarea ta — Alexandra Make Up",
      html: `<p>Bună, ${escapeHtml(data.name)}! Am primit solicitarea ta de programare și te vom contacta în curând la numărul ${escapeHtml(
        data.phone,
      )}.</p>`,
    });
  }

  return { ok: true, emailSent: result.sent };
}
