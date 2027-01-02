"use client";
import { useEffect, useState } from "react";
import { Check, Hammer, Home, Loader2, MessageCircle } from "lucide-react";
import { STATES, areasFor, lgasFor } from "@/lib/nigeria";
import { ABROAD, SERVICE_OPTIONS, SUPPORT_EMAIL, buildPayload, formspreeUrl, validateWaitlist, whatsappShareLink, type WaitlistErrors, type WaitlistRole, type WaitlistValues } from "@/lib/waitlist";
import { cn } from "@/lib/utils";

const FORM_URL = formspreeUrl(process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID);
const field = "h-12 w-full rounded-2xl border-2 border-line bg-white px-4 text-base text-ink placeholder:text-ink-muted/70 focus:border-forest-700";
const empty: WaitlistValues = { role: "customer", name: "", email: "", whatsapp: "", service: "", state: "", lga: "", area: "", consent: false, website: "" };
const ROLES: [WaitlistRole, string, typeof Home][] = [["customer", "I need a professional", Home], ["professional", "I offer a service", Hammer]];

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return <div><label htmlFor={id} className="mb-1.5 block text-sm font-bold">{label}</label>{children}{error ? <p id={`${id}-msg`} role="alert" className="mt-1 text-sm font-semibold text-danger">{error}</p> : hint ? <p id={`${id}-msg`} className="mt-1 text-xs text-ink-muted">{hint}</p> : null}</div>;
}

export function WaitlistForm() {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState<WaitlistErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [failure, setFailure] = useState("");
  const pro = v.role === "professional";
  function set<K extends keyof WaitlistValues>(k: K, value: WaitlistValues[K]) { setV((p) => ({ ...p, [k]: value })); setErrors((e) => (k === "role" ? {} : { ...e, [k]: undefined })); }
  const abroad = v.state === ABROAD, areas = areasFor(v.state, v.lga);
  const pickState = (state: string) => { setV((p) => ({ ...p, state, lga: "", area: "" })); setErrors((e) => ({ ...e, state: undefined, lga: undefined, area: undefined })); };
  // "Join as a professional" links and the photo tiles elsewhere on the page pre-fill the form.
  useEffect(() => {
    const onClick = (e: MouseEvent) => { 
      const el = e.target as Element | null;
      if (el?.closest?.("[data-join-pro]")) setV((p) => ({ ...p, role: "professional" }));
      const service = el?.closest?.("[data-service]")?.getAttribute("data-service");
      if (service) setV((p) => ({ ...p, service }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  const a11y = (k: keyof WaitlistValues) => ({ id: `wl-${k}`, "aria-invalid": !!errors[k], "aria-describedby": `wl-${k}-msg`, className: cn(field, errors[k] && "border-danger") });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setFailure("");
    const r = validateWaitlist(v);
    if (!r.ok) {
      setErrors(r.errors);
      const first = (["name", "email", "whatsapp", "service", "state", "lga", "area", "consent"] as const).find((k) => r.errors[k]);
      if (first) document.getElementById(`wl-${first}`)?.focus();
      return;
    }
    if (r.spam) { setStatus("done"); return; }   // a bot filled the hidden field: send nothing
    if (!FORM_URL) { setFailure("Sign-ups are not open yet. Please check back shortly."); return; }
    setStatus("sending");
    const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 20000);
    try {
      const res = await fetch(FORM_URL, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(buildPayload(r.data, { page: window.location.origin, now: new Date() })), signal: ctrl.signal });
      if (res.ok) {
        // The sign-up is saved. Ask the server to send the welcome email; if that fails, the sign-up still counts.
        void fetch("/api/welcome", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v), keepalive: true }).catch(() => {});
        setStatus("done"); return;
      }
      setFailure(res.status === 429 ? "Too many attempts. Please wait a minute and try again." : "We could not save your details. Please check them and try again.");
    } catch { setFailure("We could not connect. Check your internet and try again."); }
    finally { clearTimeout(timer); }
    setStatus("idle");
  }

  if (status === "done") return (
    <div role="status" className="animate-rise py-8 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest text-white"><Check className="h-8 w-8" aria-hidden="true" /></span>
      <h2 className="mt-5 text-2xl font-extrabold">You are on the list, {v.name.trim().split(/\s+/)[0]}!</h2>
      <p className="mx-auto mt-2 max-w-sm text-ink-muted">We will contact you by email or WhatsApp when DECA opens.</p>
      <a href={whatsappShareLink(window.location.origin)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex h-12 items-center gap-2 rounded-control bg-[#25D366] px-6 font-bold text-[#073b1c]"><MessageCircle className="h-5 w-5" aria-hidden="true" />Tell a friend on WhatsApp</a>
      <button type="button" onClick={() => { setV(empty); setStatus("idle"); }} className="mx-auto mt-4 block h-11 text-sm font-bold text-forest underline">Add another person</button>
    </div>
  );
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div><h2 className="text-2xl font-extrabold">Get early access</h2><p className="mt-1 text-sm text-ink-muted">Join free. It takes less than a minute.</p></div>
      <fieldset><legend className="sr-only">I am joining because</legend>
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-mint-100 p-1.5">{ROLES.map(([r, text, Icon]) => (
          <label key={r} className={cn("flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl px-2 text-center text-sm font-extrabold leading-tight transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-forest-700", v.role === r ? "bg-forest text-white" : "text-forest hover:bg-white/60")}>
            <input type="radio" name="role" value={r} checked={v.role === r} onChange={() => set("role", r)} className="sr-only" /><Icon className="h-4 w-4 shrink-0" aria-hidden="true" />{text}</label>))}</div></fieldset>
      <Field id="wl-name" label="Your name" error={errors.name}><input {...a11y("name")} value={v.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" maxLength={80} /></Field>
      <Field id="wl-email" label="Email" error={errors.email}><input {...a11y("email")} type="email" value={v.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" maxLength={120} placeholder="you@example.com" /></Field>
      <Field id="wl-whatsapp" label="WhatsApp number" error={errors.whatsapp} hint="Outside Nigeria? Start with + and your country code."><input {...a11y("whatsapp")} type="tel" value={v.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} autoComplete="tel" maxLength={25} placeholder="0803 123 4567" /></Field>
      <Field id="wl-service" label={pro ? "Service you offer" : "Help needed (optional)"} error={errors.service}><select {...a11y("service")} value={v.service} onChange={(e) => set("service", e.target.value)}><option value="">{pro ? "Choose one" : "Not sure yet"}</option>{SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}</select></Field>
      <div className={cn("grid gap-4", v.state && !abroad && "sm:grid-cols-2")}>
        <Field id="wl-state" label={pro ? "State" : "State (optional)"} error={errors.state}><select {...a11y("state")} value={v.state} onChange={(e) => pickState(e.target.value)}><option value="">Choose state</option>{STATES.map((s) => <option key={s}>{s}</option>)}<option>{ABROAD}</option></select></Field>
        {v.state && !abroad && <div className="animate-rise"><Field id="wl-lga" label="City / local government" error={errors.lga}><select {...a11y("lga")} value={v.lga} onChange={(e) => { set("lga", e.target.value); set("area", ""); }}><option value="">Choose city / LGA</option>{lgasFor(v.state).map((l) => <option key={l}>{l}</option>)}</select></Field></div>}
      </div>
      {(v.lga || abroad) && <div className="animate-rise"><Field id="wl-area" label={abroad ? "City and country" : "Town or area (optional)"} error={errors.area}><input {...a11y("area")} value={v.area} onChange={(e) => set("area", e.target.value)} maxLength={80} placeholder={abroad ? "e.g. London, UK" : areas[0] ? `e.g. ${areas[0]}` : "Type your town or area"} /></Field>
        {areas.length > 0 && <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Areas in ${v.lga}`}>{areas.map((x) => <button key={x} type="button" aria-pressed={v.area === x} onClick={() => set("area", v.area === x ? "" : x)} className={cn("min-h-10 rounded-control px-3.5 text-sm font-bold transition-colors duration-200", v.area === x ? "bg-forest text-white" : "bg-mint-100 text-forest hover:bg-mint")}>{x}</button>)}</div>}</div>}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => set("website", e.target.value)} /></label></div>
      <div><label className="flex cursor-pointer items-start gap-3 text-sm"><input id="wl-consent" type="checkbox" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={!!errors.consent} className="mt-0.5 h-5 w-5 shrink-0 accent-forest" /><span>DECA may contact me by email and WhatsApp about the launch. I can ask to be removed at any time.</span></label>{errors.consent && <p role="alert" className="mt-1 text-sm font-semibold text-danger">{errors.consent}</p>}</div>
      {failure && <p role="alert" className="rounded-2xl bg-danger/10 p-3 text-sm font-semibold text-danger">{failure} Need help? Email <a href={`mailto:${SUPPORT_EMAIL}`} className="underline">{SUPPORT_EMAIL}</a>.</p>}
      <button type="submit" disabled={status === "sending"} className="sheen inline-flex h-14 w-full items-center justify-center gap-2 rounded-control bg-forest text-lg font-extrabold text-white transition-colors duration-200 hover:bg-forest-700 disabled:opacity-70">{status === "sending" ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />Joining…</> : "Join the waitlist"}</button>
    </form>
  );
}
