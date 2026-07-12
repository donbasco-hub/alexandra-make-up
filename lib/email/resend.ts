import { Resend } from "resend";

const FROM = process.env.RESEND_FROM_EMAIL || "Alexandra Make Up <onboarding@resend.dev>";
const ADMIN_EMAIL = process.env.RESEND_TO_EMAIL;

let client: Resend | null = null;

function getClient(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null;
  if (!client) client = new Resend(process.env.RESEND_API_KEY);
  return client;
}

interface SendEmailInput {
  subject: string;
  html: string;
  replyTo?: string;
}

export async function sendAdminNotification({ subject, html, replyTo }: SendEmailInput): Promise<{
  sent: boolean;
  reason?: string;
}> {
  const resend = getClient();

  if (!resend || !ADMIN_EMAIL) {
    console.warn(
      "[email] Resend nu este configurat (lipsește RESEND_API_KEY sau RESEND_TO_EMAIL). " +
        "Cererea a fost înregistrată, dar emailul nu a fost trimis. Conținut:\n",
      { subject, html },
    );
    return { sent: false, reason: "not_configured" };
  }

  try {
    await resend.emails.send({
      from: FROM,
      to: ADMIN_EMAIL,
      subject,
      html,
      ...(replyTo ? { replyTo } : {}),
    });
    return { sent: true };
  } catch (error) {
    console.error("[email] Trimiterea emailului către administrator a eșuat:", error);
    return { sent: false, reason: "send_failed" };
  }
}

export async function sendClientConfirmation({
  to,
  subject,
  html,
}: SendEmailInput & { to: string }): Promise<void> {
  const resend = getClient();
  if (!resend) return;
  try {
    await resend.emails.send({ from: FROM, to, subject, html });
  } catch (error) {
    console.error("[email] Trimiterea confirmării către client a eșuat:", error);
  }
}
