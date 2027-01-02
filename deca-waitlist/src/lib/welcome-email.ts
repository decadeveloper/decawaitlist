import type { WaitlistData } from "./waitlist";

/** The waitlist welcome email. It changes with what each person told us: role, service and area. */
export const WELCOME_SUBJECT = "You are on the DECA waitlist";

const SITE = "https://www.getdeca.com.ng";
const FONT = "font-family:'Manrope',Arial,Helvetica,sans-serif;";
const HERO: Record<string, [file: string, alt: string]> = {
  Electrical: ["electrical", "An electrician at work, inside the DECA logo"],
  Plumbing: ["plumbing", "A plumber at work, inside the DECA logo"],
  "Pest control": ["pest-control", "A pest control professional at work, inside the DECA logo"],
};
const SHARE = `https://wa.me/?text=${encodeURIComponent(`I just joined the DECA waitlist. DECA connects people who need work done with professionals who can do it. Join here: ${SITE}`)}`;

export type WelcomeDetails = Pick<WaitlistData, "role" | "service" | "state" | "lga"> & { name: string };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function content(d: WelcomeDetails) {
  const pro = d.role === "professional";
  const area = [d.lga, d.state].filter(Boolean).join(", ");
  const service = d.service === "Other" || d.service === "Not sure yet" ? "" : d.service;
  const rows: [string, string][] = [["Name", d.name === "Hello" ? "" : d.name], ["Joining as", pro ? "Professional" : "Customer"], [pro ? "Your service" : "You need", service], ["Your area", area]];
  return {
    hello: d.name === "Hello" ? "Your place is saved." : `${d.name}, your place is saved.`,
    intro: "We will email you when DECA opens. Here is what we have down for you.",
    rows: rows.filter(([, v]) => v),
    heading: pro ? "Be ready before the first customer looks for you" : "What happens when we open",
    steps: (pro
      ? [["Photograph your best work", "Clear photos of finished jobs, taken in good light."], ["Find your documents", "You complete verification before customers can find you."], ["Know your prices", "You will add your services and what you charge."]]
      : [["Find someone in your area", "Look through profiles, past work and reviews."], ["See the price first", "You get a quotation before any work starts."], ["Talk in DECA chat", "Keep the job details in one place."]]) as [string, string][],
    share: pro ? "Know someone else who is good at what they do?" : "Know someone good with their hands?",
  };
}

export function welcomeText(d: WelcomeDetails): string {
  const c = content(d);
  return [c.hello, c.intro, c.rows.map(([k, v]) => `${k}: ${v}`).join("\n"), c.heading, c.steps.map(([a, b], i) => `${i + 1}. ${a}. ${b}`).join("\n"),
    `${c.share} Tell them to join: ${SITE}`, "You got this because you joined the waitlist at getdeca.com.ng.\nNeed help? support@getdeca.com.ng\nDECA Ltd"].join("\n\n") + "\n";
}

export function welcomeHtml(d: WelcomeDetails): string {
  const c = content(d), [photo, alt] = HERO[d.service] ?? ["carpentry", "A carpenter at work, inside the DECA logo"];
  const rows = c.rows.map(([k, v], i) => `<tr><td style="padding:14px 0;${i ? "border-top:1px solid #2d6653;" : ""}"><p style="margin:0;${FONT}font-size:14px;line-height:20px;color:#bff0d6;">${k}</p><p style="margin:2px 0 0;${FONT}font-size:22px;line-height:28px;font-weight:800;color:#ffffff;word-break:break-word;">${esc(v)}</p></td></tr>`).join("\n");
  const steps = c.steps.map(([a, b], i) => `<tr><td width="54" valign="top" style="width:54px;padding:0 0 24px;${FONT}font-size:44px;line-height:44px;font-weight:800;color:#1f7a56;">${i + 1}</td><td valign="top" style="padding:0 0 24px;"><p style="margin:0;${FONT}font-size:18px;line-height:24px;font-weight:800;color:#14231d;">${a}</p><p style="margin:3px 0 0;${FONT}font-size:16px;line-height:24px;color:#4c655a;">${b}</p></td></tr>`).join("\n");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${WELCOME_SUBJECT}</title>
<style>@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700;800&display=swap');</style>
</head>
<body style="margin:0;padding:0;background-color:#bff0d6;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">Your place is saved. We will email you when DECA opens.</div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#bff0d6" style="background-color:#bff0d6;">
<tr><td align="center">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:560px;">

<tr><td bgcolor="#bff0d6" style="background-color:#bff0d6;">
<img src="${SITE}/email/welcome-${photo}.jpg" width="560" alt="You are in. ${alt}" style="display:block;border:0;width:100%;max-width:560px;height:auto;${FONT}font-size:40px;line-height:46px;font-weight:800;color:#0b3427;">
</td></tr>

<tr><td bgcolor="#0f4a38" style="background-color:#0f4a38;padding:36px 28px 26px;">
<h1 style="margin:0;${FONT}font-size:32px;line-height:38px;font-weight:800;letter-spacing:-0.5px;color:#ffffff;word-break:break-word;">${esc(c.hello)}</h1>
<p style="margin:12px 0 18px;${FONT}font-size:17px;line-height:26px;color:#dcf6e8;">${c.intro}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#0b3427" style="background-color:#0b3427;border-radius:0 56px 56px 0;"><tr><td style="padding:8px 40px 10px 22px;border-left:8px solid #bff0d6;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
${rows}
</table>
</td></tr></table>
</td></tr>

<tr><td bgcolor="#ffffff" style="background-color:#ffffff;padding:40px 28px 16px;">
<h2 style="margin:0 0 26px;${FONT}font-size:27px;line-height:33px;font-weight:800;letter-spacing:-0.4px;color:#0b3427;">${c.heading}</h2>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
${steps}
</table>
</td></tr>

<tr><td bgcolor="#bff0d6" style="background-color:#bff0d6;padding:38px 28px 34px;">
<h2 style="margin:0 0 20px;${FONT}font-size:27px;line-height:33px;font-weight:800;letter-spacing:-0.4px;color:#0b3427;">${c.share}</h2>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td align="center" bgcolor="#0b3427" style="background-color:#0b3427;border-radius:12px;"><a href="${SHARE}" target="_blank" style="display:block;padding:18px 20px;${FONT}font-size:17px;line-height:22px;font-weight:800;color:#ffffff;text-decoration:none;border-radius:12px;">Share DECA on WhatsApp</a></td></tr></table>
<p style="margin:34px 0 0;${FONT}font-size:14px;line-height:22px;color:#0b3427;">You got this because you joined the waitlist at <a href="${SITE}" style="color:#0b3427;font-weight:700;">getdeca.com.ng</a>.<br>Need help? <a href="mailto:support@getdeca.com.ng" style="color:#0b3427;font-weight:700;">support@getdeca.com.ng</a><br>&copy; DECA Ltd</p>
</td></tr>

</table>
</td></tr>
</table>
</body>
</html>
`;
}
