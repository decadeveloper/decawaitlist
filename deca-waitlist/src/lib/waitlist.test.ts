import { describe, expect, it } from "vitest";
import { buildPayload, formspreeUrl, normalizeWhatsapp, validateWaitlist, whatsappShareLink, type WaitlistValues } from "./waitlist";

const ok: WaitlistValues = { role: "customer", name: "  Ngozi   Okoro ", email: " NGOZI@Example.com ", whatsapp: "0803 123 4567", service: "", state: "", lga: "", area: "", consent: true, website: "" };
describe("WhatsApp numbers", () => {
  it("cleans the ways Nigerians type numbers", () => {
    for (const n of ["08031234567", "0803 123 4567", "0803-123-4567", "8031234567", "2348031234567", "+234 803 123 4567", "002348031234567", "(0803) 123 4567"]) expect(normalizeWhatsapp(n)).toBe("+2348031234567");
  });
  it("keeps valid international numbers and rejects nonsense", () => {
    expect(normalizeWhatsapp("+44 7700 900123")).toBe("+447700900123");
    for (const bad of ["", "abc", "0803", "+234 603 123 4567", "+2348031234", "+0123456789", "080312345678", "+1234567890123456", "08031234567x"]) expect(normalizeWhatsapp(bad)).toBeNull();
  });
});
describe("validation", () => {
  it("accepts a customer with the basics and tidies values", () => {
    expect(validateWaitlist(ok)).toEqual({ ok: true, spam: false, data: { role: "customer", name: "Ngozi Okoro", email: "ngozi@example.com", whatsapp: "+2348031234567", service: "Not sure yet", state: "", lga: "", area: "" } });
  });
  it("requires service and city from professionals", () => {
    const r = validateWaitlist({ ...ok, role: "professional" }); expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["service", "state"]);
    expect(validateWaitlist({ ...ok, role: "professional", service: "Plumbing", state: "Delta", lga: "Uvwie" }).ok).toBe(true);
  });
  it("checks that the city belongs to the state", () => {
    expect(validateWaitlist({ ...ok, state: "Lagos", lga: "Uvwie" }).ok).toBe(false); expect(validateWaitlist({ ...ok, state: "Lagos", lga: "Ikeja" }).ok).toBe(true);
    expect(validateWaitlist({ ...ok, role: "professional", service: "Plumbing", state: "Delta" }).ok).toBe(false);
    expect(validateWaitlist({ ...ok, state: "Outside Nigeria", area: "London" }).ok).toBe(true);
  });
  it("rejects bad values and missing consent", () => {
    for (const v of [{ email: "nope" }, { email: "a@b" }, { name: "A" }, { whatsapp: "123" }, { consent: false }, { service: "Hacking" }]) expect(validateWaitlist({ ...ok, ...v }).ok).toBe(false);
  });
  it("flags the hidden spam field", () => { const r = validateWaitlist({ ...ok, website: "http://spam.test" }); expect(r.ok && r.spam).toBe(true); });
});
describe("Formspree", () => {
  it("builds a clear payload", () => {
    const r = validateWaitlist({ ...ok, role: "professional", service: "Electrical", state: "Delta", lga: "Uvwie", area: "Effurun" }); if (!r.ok) throw new Error("invalid");
    expect(buildPayload(r.data, { page: "https://deca.test/", now: new Date("2026-12-31T10:00:00Z") })).toMatchObject({ _subject: "DECA waitlist: Professional, Ngozi Okoro", type: "Professional", whatsapp: "+2348031234567", service: "Electrical", state: "Delta", city_or_lga: "Uvwie", area: "Effurun", submitted_at: "2026-12-31T10:00:00.000Z" });
  });
  it("accepts an id or full address, nothing else", () => {
    for (const good of ["xyzabcde", " https://formspree.io/f/xyzabcde "]) expect(formspreeUrl(good)).toBe("https://formspree.io/f/xyzabcde");
    for (const bad of [undefined, "", "ab", "has space", "https://evil.test/xyzabcde"]) expect(formspreeUrl(bad)).toBeNull();
    expect(whatsappShareLink("https://deca.test")).toContain(encodeURIComponent("https://deca.test"));
  });
});
