import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { validateWaitlist, type WaitlistValues } from "@/lib/waitlist";
import { WELCOME_SUBJECT, welcomeHtml, welcomeText } from "@/lib/welcome-email";

/** Sends the Resend welcome email after a waitlist sign-up. The API key stays on the server. */
export const runtime = "nodejs";

const DEFAULT_FROM = "DECA <support@getdeca.com.ng>";

/** First name only, letters only, so nobody can place links or code in an email sent by DECA. */
function firstName(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? "";
  if (!/^[\p{L}\p{M}'’-]{2,30}$/u.test(first)) return "Hello";
  const word = first === first.toUpperCase() ? first.toLowerCase() : first; // "ebuka" and "EBUKA" both become "Ebuka"
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function sameSite(req: Request): boolean {
  try { return new URL(req.headers.get("origin") ?? "").host === req.headers.get("host"); } catch { return false; }
}

export async function POST(req: Request) {
  if (!sameSite(req)) return NextResponse.json({ ok: false }, { status: 403 });
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) {
    console.error("Welcome email not sent: RESEND_API_KEY is missing in Vercel.");
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  const empty: WaitlistValues = { role: "customer", name: "", email: "", whatsapp: "", service: "", state: "", lga: "", area: "", consent: false, website: "" };
  const values: Record<string, unknown> = { ...empty };
  try {
    const body: unknown = await req.json();
    for (const [k, fallback] of Object.entries(empty)) {
      const given = (body as Record<string, unknown> | null)?.[k];
      if (typeof given === typeof fallback) values[k] = given;
    }
  } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  const r = validateWaitlist(values as WaitlistValues);
  if (!r.ok) return NextResponse.json({ ok: false }, { status: 400 });
  if (r.spam) return NextResponse.json({ ok: true });

  const details = { ...r.data, name: firstName(r.data.name) };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        // One welcome email per address per day, even if the form is sent twice.
        "Idempotency-Key": `deca-welcome-${createHash("sha256").update(r.data.email).digest("hex")}`,
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM?.trim() || DEFAULT_FROM,
        to: [r.data.email],
        subject: WELCOME_SUBJECT,
        html: welcomeHtml(details),
        text: welcomeText(details),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (res.ok || res.status === 409) return NextResponse.json({ ok: true });
    console.error("Resend refused the welcome email:", res.status, (await res.text()).slice(0, 300));
  } catch (e) { console.error("Could not reach Resend:", e instanceof Error ? e.message : "unknown error"); }
  return NextResponse.json({ ok: false }, { status: 502 });
}
