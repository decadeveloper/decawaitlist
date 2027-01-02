/** The waitlist welcome email. Edit the wording here; keep the HTML and plain text versions in step. */
export const WELCOME_SUBJECT = "You are on the DECA waitlist";

export function welcomeText(name: string): string {
  return `${name}, you are in.

You are on the DECA waitlist. There is nothing to do for now. We will email you when we open.

If you need work done: when we open, you can find a professional who covers your area and agree the job in DECA chat.

If you offer a service: start gathering photos of your past work and your documents. You complete verification before customers can find you.

Know a good plumber, cleaner or electrician? Tell them to join: https://www.getdeca.com.ng

You got this because you joined the waitlist at getdeca.com.ng.
Need help? support@getdeca.com.ng
DECA Ltd
`;
}

export function welcomeHtml(name: string): string {
  const safe = name.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>You are on the DECA waitlist</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700;800&display=swap');
</style>
<style>
body { margin:0; padding:0; }
@media (max-width:480px) {
  .pad { padding-left:24px !important; padding-right:24px !important; }
  .joint { padding-left:12px !important; padding-right:12px !important; }
  .h1 { font-size:34px !important; line-height:40px !important; }
  .piece { font-size:18px !important; line-height:23px !important; padding-left:16px !important; padding-right:8px !important; }
  .btnt { width:100% !important; }
  .btn a { display:block !important; width:auto !important; }
}
</style>
</head>
<body style="margin:0;padding:0;background-color:#f4faf6;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">Nothing to do for now. We will email you when DECA opens.</div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#f4faf6" style="background-color:#f4faf6;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:560px;">

<tr><td class="pad" bgcolor="#0f4a38" style="background-color:#0f4a38;border-radius:20px 20px 0 0;padding:32px 40px 0;">
<img src="https://www.getdeca.com.ng/photos/deca-logo-email.png" width="120" height="34" alt="DECA" style="display:block;border:0;width:120px;height:34px;font-family:'Manrope',Arial,Helvetica,sans-serif;font-size:24px;line-height:34px;font-weight:800;color:#ffffff;">
<h1 class="h1" style="margin:40px 0 0;font-family:'Manrope',Arial,Helvetica,sans-serif;font-size:48px;line-height:52px;font-weight:800;letter-spacing:-1px;color:#ffffff;word-break:break-word;">${safe}, you are in.</h1>
<p style="margin:16px 0 0;font-family:'Manrope',Arial,Helvetica,sans-serif;font-size:17px;line-height:27px;color:#dcf6e8;">You are on the DECA waitlist. There is nothing to do for now. We will email you when we open.</p>
</td></tr>

<tr><td class="joint" bgcolor="#0f4a38" style="background-color:#0f4a38;padding:36px 20px 20px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:separate;">
<tr>
<td class="piece" rowspan="3" width="44%" valign="middle" bgcolor="#ffffff" style="background-color:#ffffff;padding:0 8px 0 20px;font-family:'Manrope',Arial,Helvetica,sans-serif;font-size:22px;line-height:28px;font-weight:800;color:#0f4a38;">Work that<br>needs doing</td>
<td width="30" height="35" bgcolor="#ffffff" style="width:30px;height:35px;background-color:#ffffff;font-size:0;line-height:0;">&nbsp;</td>
<td class="piece" rowspan="3" valign="middle" bgcolor="#bff0d6" style="background-color:#bff0d6;border-radius:0 73px 73px 0;padding:0 20px 0 20px;font-family:'Manrope',Arial,Helvetica,sans-serif;font-size:22px;line-height:28px;font-weight:800;color:#0b3427;">Someone good<br>to do it</td>
</tr>
<tr><td width="30" height="76" bgcolor="#ffffff" style="width:30px;height:76px;background-color:#ffffff;font-size:0;line-height:0;"><div style="width:0;height:44px;border-left:30px solid #bff0d6;border-top:16px solid #ffffff;border-bottom:16px solid #ffffff;font-size:0;line-height:0;"></div></td></tr>
<tr><td width="30" height="35" bgcolor="#ffffff" style="width:30px;height:35px;background-color:#ffffff;font-size:0;line-height:0;">&nbsp;</td></tr>
</table>
</td></tr>

<tr><td class="pad" bgcolor="#ffffff" style="background-color:#ffffff;padding:12px 40px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
<tr><td style="padding:24px 0;border-bottom:1px solid #dcebe3;">
<h2 style="margin:0 0 6px;font-family:'Manrope',Arial,Helvetica,sans-serif;font-size:19px;line-height:26px;font-weight:800;color:#14231d;">If you need work done</h2>
<p style="margin:0;font-family:'Manrope',Arial,Helvetica,sans-serif;font-size:16px;line-height:25px;color:#4c655a;">When we open, you can find a professional who covers your area and agree the job in DECA chat.</p>
</td></tr>
<tr><td style="padding:24px 0;">
<h2 style="margin:0 0 6px;font-family:'Manrope',Arial,Helvetica,sans-serif;font-size:19px;line-height:26px;font-weight:800;color:#14231d;">If you offer a service</h2>
<p style="margin:0;font-family:'Manrope',Arial,Helvetica,sans-serif;font-size:16px;line-height:25px;color:#4c655a;">Start gathering photos of your past work and your documents. You complete verification before customers can find you.</p>
</td></tr>
</table>
</td></tr>

<tr><td class="pad" bgcolor="#dcf6e8" style="background-color:#dcf6e8;border-radius:0 0 20px 20px;padding:32px 40px 36px;">
<h2 style="margin:0;font-family:'Manrope',Arial,Helvetica,sans-serif;font-size:24px;line-height:31px;font-weight:800;letter-spacing:-0.3px;color:#0b3427;">Know a good plumber, cleaner or electrician?</h2>
<p style="margin:8px 0 22px;font-family:'Manrope',Arial,Helvetica,sans-serif;font-size:16px;line-height:25px;color:#14231d;">Tell them to join before we open.</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="btnt"><tr><td class="btn" align="center" bgcolor="#0f4a38" style="background-color:#0f4a38;border-radius:12px;"><a href="https://wa.me/?text=I%20just%20joined%20the%20DECA%20waitlist.%20DECA%20connects%20people%20who%20need%20work%20done%20with%20professionals%20who%20can%20do%20it.%20Join%20here%3A%20https%3A%2F%2Fwww.getdeca.com.ng" target="_blank" style="display:inline-block;padding:17px 30px;font-family:'Manrope',Arial,Helvetica,sans-serif;font-size:16px;line-height:20px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:12px;">Share on WhatsApp</a></td></tr></table>
</td></tr>

<tr><td class="pad" style="padding:24px 40px 8px;font-family:'Manrope',Arial,Helvetica,sans-serif;font-size:13px;line-height:21px;color:#4c655a;">
You got this because you joined the waitlist at <a href="https://www.getdeca.com.ng" style="color:#0f4a38;font-weight:700;">getdeca.com.ng</a>.<br>
Need help? <a href="mailto:support@getdeca.com.ng" style="color:#0f4a38;font-weight:700;">support@getdeca.com.ng</a><br>
&copy; DECA Ltd
</td></tr>

</table>
</td></tr>
</table>
</body>
</html>
`;
}
