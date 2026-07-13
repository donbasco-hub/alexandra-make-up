import crypto from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Sanity webhook target: called automatically whenever Alexandra publishes a
 * change in Sanity Studio. Verifies the request really came from Sanity
 * (HMAC signature, per Sanity's documented webhook format) then revalidates
 * the Next.js cache tag for that document type, so the live site updates
 * within seconds — no redeploy, no GitHub, no Vercel dashboard involved.
 *
 * One-time setup (in the Sanity project dashboard, not in code): API →
 * Webhooks → add one pointing at https://<site>/api/revalidate, projection
 * `{"_type": _type, "slug": slug.current}`, and a secret matching
 * SANITY_REVALIDATE_SECRET below.
 */
function isValidSignature(body: string, header: string | null, secret: string): boolean {
  if (!header) return false;
  const parts = Object.fromEntries(
    header.split(",").map((part) => {
      const [key, value] = part.split("=");
      return [key, value];
    }),
  );
  const { t, v1 } = parts;
  if (!t || !v1) return false;

  const expected = crypto.createHmac("sha256", secret).update(`${t}.${body}`).digest("base64url");
  const expectedBuffer = Buffer.from(expected);
  const actualBuffer = Buffer.from(v1);
  if (expectedBuffer.length !== actualBuffer.length) return false;
  return crypto.timingSafeEqual(expectedBuffer, actualBuffer);
}

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "SANITY_REVALIDATE_SECRET nu este configurat." },
      { status: 500 },
    );
  }

  const body = await request.text();
  const signature = request.headers.get("sanity-webhook-signature");
  if (!isValidSignature(body, signature, secret)) {
    return NextResponse.json({ error: "Semnătură invalidă." }, { status: 401 });
  }

  let payload: { _type?: string; slug?: string };
  try {
    payload = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "Corp de cerere invalid." }, { status: 400 });
  }

  if (!payload._type) {
    return NextResponse.json({ error: "Lipsește _type în payload." }, { status: 400 });
  }

  const tags = [payload._type];
  if (payload.slug) tags.push(`${payload._type}:${payload.slug}`);
  tags.forEach((tag) => revalidateTag(tag, { expire: 0 }));

  return NextResponse.json({ revalidated: true, tags, now: Date.now() });
}
