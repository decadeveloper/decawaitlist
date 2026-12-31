import { ArrowRight, Check, FileText, MessagesSquare, ShieldCheck } from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/waitlist";
import { ChatPhone, QuotePhone } from "./phones";
import { WaitlistForm } from "./waitlist-form";

const STEPS = [["Find", "See professionals near you, what DECA has verified and the work they have done."], ["Ask", "Describe the job in a chat, send photos and get an itemised quotation."], ["Approve", "Accept the quotation you like. Nothing starts until you say yes."], ["Review", "Confirm the job is done, then leave a review that helps the next person."]];
const WHY = [
  { Icon: ShieldCheck, title: "Know who you are hiring", text: "DECA reviews professionals before they are listed, and shows you exactly what was checked." },
  { Icon: FileText, title: "Agree the price first", text: "Labour and materials are written down in a quotation before any work starts." },
  { Icon: MessagesSquare, title: "Keep it in one place", text: "Messages, photos, quotations and bookings stay together, so there is a record of what was agreed." },
];
const PRO = ["A profile that shows your best work", "Enquiries from people who need your service", "Quotations, bookings and jobs managed from your phone", "Reviews that only come from completed jobs"];
const FAQ = [
  ["When does DECA open?", "We are still building and testing. People on the waitlist will hear from us first, by email or WhatsApp."],
  ["Does it cost anything to join?", "No. The waitlist is free and there is no obligation."],
  ["What will you do with my details?", "We will use your email and WhatsApp number to tell you about the DECA launch. We will not sell them."],
  ["How will professionals be verified?", "DECA reviewers check the documents a professional submits. Verification cannot be bought."],
  ["Can I be removed from the list?", "Yes. Reply to any message from us and ask to be removed."],
];
const cta = "inline-flex h-12 items-center gap-2 rounded-control px-6 font-extrabold";

export function Landing() {
  return (
    <div className="overflow-x-clip bg-canvas">
      <div className="relative bg-forest-900 text-white" style={{ backgroundImage: "radial-gradient(900px 600px at 90% 0%, #1f7a56 0%, transparent 65%), radial-gradient(700px 500px at 0% 100%, #145a43 0%, transparent 60%)" }}>
        <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5"><span className="text-2xl font-extrabold tracking-tight">DECA</span><a href="#join" className={`${cta} h-11 bg-white/10 text-sm ring-1 ring-inset ring-white/25 hover:bg-white/20`}>Join the waitlist</a></header>
        <main className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-10">
          <div className="animate-rise">
            <h1 className="text-[2.7rem] font-extrabold leading-[1.03] tracking-tight sm:text-6xl lg:text-[4.4rem]">Good work starts with the right connection.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mint">DECA is launching soon in Nigeria. Find trusted plumbers, electricians, cleaners and more, agree a clear price and get the job done.</p>
            <ul className="mt-7 space-y-3 font-semibold">{["Professionals reviewed by DECA", "Itemised quotations before work starts", "Chat without sharing your phone number"].map((t) => <li key={t} className="flex items-center gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint text-forest"><Check className="h-4 w-4" aria-hidden="true" /></span>{t}</li>)}</ul>
          </div>
          <div id="join" className="relative animate-rise scroll-mt-4 rounded-sheet bg-white p-5 text-ink shadow-[0_30px_80px_rgba(0,0,0,.3)] sm:p-7"><WaitlistForm /></div>
        </main>
      </div>

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:py-28">
        <div><h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">From a leaking tap to a finished job, in one place.</h2>
          <ol className="mt-9 space-y-6">{STEPS.map(([t, d], i) => <li key={t} className="flex gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest font-extrabold text-white">{i + 1}</span><div><h3 className="text-lg font-extrabold">{t}</h3><p className="text-ink-muted">{d}</p></div></li>)}</ol></div>
        <div className="relative isolate"><div aria-hidden="true" className="absolute inset-x-0 bottom-10 top-10 -z-10 rounded-sheet bg-mint" />
          <div className="flex justify-center"><div className="animate-float"><ChatPhone /></div><div className="animate-float-slow -ml-10 mt-14 hidden sm:block"><QuotePhone /></div></div>
          <p className="relative mt-4 text-center text-xs font-semibold text-ink-muted">App preview. Names and prices are examples.</p></div>
      </section>

      <section className="bg-white py-20"><div className="mx-auto max-w-6xl px-5"><h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">Hiring someone should not feel like a gamble.</h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">{WHY.map(({ Icon, title, text }) => <li key={title}><span className="grid h-14 w-14 place-items-center rounded-2xl bg-mint text-forest"><Icon className="h-7 w-7" aria-hidden="true" /></span><h3 className="mt-5 text-xl font-extrabold">{title}</h3><p className="mt-2 text-ink-muted">{text}</p></li>)}</ul></div></section>

      <section className="mx-auto max-w-6xl px-5 py-20"><h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Whatever needs doing.</h2>
        <ul className="mt-8 flex flex-wrap gap-2.5">{SERVICE_OPTIONS.filter((s) => s !== "Other").map((s) => <li key={s} className="rounded-control bg-white px-4 py-2.5 text-sm font-bold text-forest ring-1 ring-line">{s}</li>)}</ul></section>

      <section className="mx-auto max-w-6xl px-5"><div className="grid gap-8 rounded-sheet bg-forest p-7 text-white md:grid-cols-2 md:items-center md:p-12"><div><h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Good at what you do? Get found for it.</h2><p className="mt-3 text-mint">Join as a professional and we will invite you to set up your profile before customers arrive.</p><a href="#join" data-join-pro="" className={`${cta} mt-6 bg-white text-forest`}>Join as a professional <ArrowRight className="h-4 w-4" aria-hidden="true" /></a></div>
        <ul className="space-y-4 font-semibold">{PRO.map((t) => <li key={t} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-mint" aria-hidden="true" />{t}</li>)}</ul></div></section>

      <section className="mx-auto max-w-3xl px-5 py-20"><h2 className="text-3xl font-extrabold tracking-tight">Questions</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">{FAQ.map(([q, a]) => <details key={q} className="group py-4"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="text-2xl text-forest-700 transition-transform group-open:rotate-45">+</span></summary><p className="pb-2 pr-8 text-ink-muted">{a}</p></details>)}</div>
        <a href="#join" className={`${cta} mt-10 bg-forest text-white hover:bg-forest-700`}>Join the waitlist</a></section>

      <footer className="border-t border-line bg-white"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-7 text-sm text-ink-muted"><p>© Deca Ltd</p><p>Good work starts with the right connection.</p></div></footer>
    </div>
  );
}
