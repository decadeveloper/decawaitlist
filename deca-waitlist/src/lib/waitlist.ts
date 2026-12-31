import { STATES, lgasFor } from "./nigeria";

export const SUPPORT_EMAIL = "support@getdeca.com.ng";
export const ABROAD = "Outside Nigeria";
export type WaitlistRole = "customer" | "professional";
export const SERVICE_OPTIONS = [
  "Plumbing", "Electrical", "Cleaning", "Air conditioning and refrigeration", "Carpentry", "Painting", "Tiling", "Masonry",
  "Furniture and interior", "Appliance repairs", "Gardening and landscaping", "Moving and relocation", "Pest control", "Laundry",
  "Beauty and personal care", "Automotive", "Technology and IT support", "Other",
] as const;

/** Cleans a WhatsApp number into +international format. Accepts local Nigerian formats, or + / 00 prefixes for other countries. */
export function normalizeWhatsapp(input: string): string | null {
  let s = input.trim().replace(/[\s\-().]/g, "");
  if (s.startsWith("00")) s = "+" + s.slice(2);
  if (s.startsWith("+")) {
    const d = s.slice(1);
    if (!/^[1-9]\d{7,14}$/.test(d)) return null;
    if (d.startsWith("234")) return /^234[789]\d{9}$/.test(d) ? "+" + d : null;
    return "+" + d;
  }
  if (/^0[789]\d{9}$/.test(s)) return "+234" + s.slice(1);
  if (/^234[789]\d{9}$/.test(s)) return "+" + s;
  if (/^[789]\d{9}$/.test(s)) return "+234" + s;
  return null;
}

export type WaitlistValues = { role: WaitlistRole; name: string; email: string; whatsapp: string; service: string; state: string; lga: string; area: string; consent: boolean; website: string };
export type WaitlistData = Omit<WaitlistValues, "consent" | "website">;
export type WaitlistErrors = Partial<Record<keyof WaitlistValues, string>>;
export type WaitlistResult = { ok: true; data: WaitlistData; spam: boolean } | { ok: false; errors: WaitlistErrors };

export function validateWaitlist(v: WaitlistValues): WaitlistResult {
  const errors: WaitlistErrors = {};
  const name = v.name.trim().replace(/\s+/g, " "), email = v.email.trim().toLowerCase(), area = v.area.trim().replace(/\s+/g, " "), service = v.service.trim();
  const known = (SERVICE_OPTIONS as readonly string[]).includes(service);
  if (name.length < 2 || name.length > 80) errors.name = "Enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) errors.email = "Enter a valid email address";
  const whatsapp = normalizeWhatsapp(v.whatsapp);
  if (!whatsapp) errors.whatsapp = "Enter a valid WhatsApp number, for example 0803 123 4567";
  if (v.role === "professional" && !known) errors.service = "Choose the service you offer";
  else if (service && !known) errors.service = "Choose from the list";
  const abroad = v.state === ABROAD, pro = v.role === "professional";
  if (pro && !v.state) errors.state = "Choose your state";
  else if (v.state && !abroad && !STATES.includes(v.state)) errors.state = "Choose from the list";
  if (pro && v.state && !abroad && !v.lga) errors.lga = "Choose your city or local government";
  else if (v.lga && (abroad || !lgasFor(v.state).includes(v.lga))) errors.lga = "Choose from the list";
  if (area.length > 80) errors.area = "Keep this under 80 characters";
  if (!v.consent) errors.consent = "Please agree so we can contact you";
  if (!whatsapp || Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, spam: v.website.trim() !== "", data: { role: v.role, name, email, whatsapp, service: service || "Not sure yet", state: v.state, lga: v.lga, area } };
}

/** What Formspree receives. `email` becomes the reply-to address and `_subject` the email subject. */
export function buildPayload(d: WaitlistData, ctx: { page: string; now: Date }): Record<string, string> {
  const pro = d.role === "professional";
  return {
    _subject: `DECA waitlist: ${pro ? "Professional" : "Customer"}, ${d.name}`,
    type: pro ? "Professional" : "Customer", name: d.name, email: d.email, whatsapp: d.whatsapp,
    service: d.service, state: d.state || "Not given", city_or_lga: d.lga || "Not given", area: d.area || "Not given",
    consent_to_contact: "Yes, by email and WhatsApp about the DECA launch", page: ctx.page, submitted_at: ctx.now.toISOString(),
  };
}

/** Accepts the form id ("xyzabcde") or the full address ("https://formspree.io/f/xyzabcde"). */
export function formspreeUrl(input: string | undefined | null): string | null {
  const m = (input ?? "").trim().match(/^(?:https?:\/\/formspree\.io\/f\/)?([A-Za-z0-9]{4,40})\/?$/);
  return m ? `https://formspree.io/f/${m[1]}` : null;
}
export function whatsappShareLink(siteUrl: string): string {
  return `https://wa.me/?text=${encodeURIComponent(`I just joined the waitlist for DECA, a new way to find trusted professionals for everyday jobs. Join here: ${siteUrl}`)}`;
}
