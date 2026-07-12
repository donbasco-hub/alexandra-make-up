"use server";

import { headers } from "next/headers";

import { courseInterestSchema } from "@/lib/validations/courseInterest";
import { isRateLimited } from "@/lib/rateLimit";
import { sendAdminNotification, sendClientConfirmation } from "@/lib/email/resend";
import { escapeHtml } from "@/lib/utils";
import { writeClient } from "@/sanity/lib/client";
import { isSanityConfigured } from "@/sanity/env";
import type { ActionResult } from "@/lib/actions/types";

export async function submitCourseInterest(input: unknown): Promise<ActionResult> {
  const parsed = courseInterestSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Datele introduse nu sunt valide. Verifică formularul și încearcă din nou.",
    };
  }
  const data = parsed.data;

  if (data.website) {
    return { ok: true };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(`course:${ip}`)) {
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
        type: "interes_curs",
        name: data.name,
        phone: data.phone,
        email: data.email,
        serviceOrCourse: data.course,
        preferredDate: data.preferredPeriod || "",
        message: [data.currentLevel ? `Nivel actual: ${data.currentLevel}` : "", data.message || ""]
          .filter(Boolean)
          .join(" — "),
        status: "nou",
        submittedAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error("[course-interest] Nu s-a putut salva cererea în Sanity:", error);
    }
  }

  const html = `
    <h2>Interes nou pentru curs</h2>
    <p><strong>Nume:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Telefon:</strong> ${escapeHtml(data.phone)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Curs:</strong> ${escapeHtml(data.course)}</p>
    ${data.currentLevel ? `<p><strong>Nivel actual:</strong> ${escapeHtml(data.currentLevel)}</p>` : ""}
    ${data.preferredPeriod ? `<p><strong>Perioadă dorită:</strong> ${escapeHtml(data.preferredPeriod)}</p>` : ""}
    ${data.message ? `<p><strong>Mesaj:</strong> ${escapeHtml(data.message)}</p>` : ""}
  `.trim();

  const result = await sendAdminNotification({
    subject: `Interes curs — ${data.name}`,
    html,
    replyTo: data.email,
  });

  await sendClientConfirmation({
    to: data.email,
    subject: "Am primit solicitarea ta — Alexandra Make Up",
    html: `<p>Bună, ${escapeHtml(
      data.name,
    )}! Am primit solicitarea ta de înscriere la curs și te vom contacta în curând.</p>`,
  });

  return { ok: true, emailSent: result.sent };
}
