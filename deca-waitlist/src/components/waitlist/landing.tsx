import { Logo } from "@/components/logo";
import Image from "next/image";
import { ArrowRight, Check, FileText, MessagesSquare, ShieldCheck } from "lucide-react";
import { SERVICE_OPTIONS, SUPPORT_EMAIL } from "@/lib/waitlist";
import { Reveal, RotatingTrade } from "./motion";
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
  ["Can I be removed from the list?", `Yes. Email ${SUPPORT_EMAIL} and ask to be removed.`],
];
const HERO = ["electrical", "carpentry", "plumbing", "pest-control"];
const TILES = [
  { photo: "electrical", service: "Electrical", alt: "Two electricians in orange hard hats wiring a wall", cls: "col-span-2 aspect-[4/3] md:aspect-auto md:row-span-2", pos: "object-[25%_50%]", sizes: "(min-width: 768px) 50vw, 100vw" },
  { photo: "plumbing", service: "Plumbing", alt: "A plumber in blue overalls fitting a pipe", cls: "aspect-[3/4] md:aspect-[4/5]", pos: "object-[70%_30%]", sizes: "(min-width: 768px) 25vw, 50vw" },
  { photo: "pest-control", service: "Pest control", alt: "A pest control worker in a mask and gloves spraying outdoors", cls: "aspect-[3/4] md:row-span-2 md:aspect-auto", pos: "object-[40%_20%]", sizes: "(min-width: 768px) 25vw, 50vw" },
  { photo: "carpentry", service: "Carpentry", alt: "A carpenter hammering a timber roof frame", cls: "col-span-2 aspect-[3/2] md:col-span-1 md:aspect-[4/5]", pos: "object-[18%_50%]", sizes: "(min-width: 768px) 25vw, 100vw" },
];
const cta = "inline-flex h-12 items-center gap-2 rounded-control px-6 font-extrabold";

export function Landing() {
  return (
    <div className="overflow-x-clip bg-canvas">
      <div className="relative isolate overflow-hidden bg-forest-900 text-white">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[46rem] overflow-hidden lg:h-full">
          {HERO.map((h, i) => <div key={h} className="slide absolute inset-0" style={{ animationDelay: `${i * 6 - 1}s` }}><Image src={`/photos/${h}.jpg`} alt="" fill priority={i === 0} sizes="100vw" className="object-cover object-[25%_25%]" /></div>)}
          <div className="absolute inset-0 bg-gradient-to-b from-forest-900/70 via-forest-900/80 to-forest-900 lg:bg-gradient-to-r lg:from-forest-900/95 lg:via-forest-900/80 lg:to-forest-900/40" />
        </div>
        <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5"><Logo className="h-7 w-auto sm:h-8" /><a href="#join" className={`${cta} h-11 bg-white/10 text-sm ring-1 ring-inset ring-white/25 hover:bg-white/20`}>Join the waitlist</a></header>
        <main className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-10">
          <div className="animate-rise">
            <h1 className="text-[2.7rem] font-extrabold leading-[1.03] tracking-tight sm:text-6xl lg:text-[4.4rem]">Good work starts with the right connection.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mint">Need a trusted <RotatingTrade />?<br />Agree a clear price, get the job done. DECA is launching soon in Nigeria.</p>
            <ul className="mt-7 space-y-3 font-semibold">{["Professionals reviewed by DECA", "Itemised quotations before work starts", "Chat without sharing your phone number"].map((t) => <li key={t} className="flex items-center gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint text-forest"><Check className="h-4 w-4" aria-hidden="true" /></span>{t}</li>)}</ul>
          </div>
          <div id="join" className="relative animate-rise scroll-mt-4 rounded-sheet bg-white p-5 text-ink shadow-[0_30px_80px_rgba(0,0,0,.3)] sm:p-7"><WaitlistForm /></div>
        </main>
      </div>

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:py-28">
        <Reveal><h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">From a leaking tap to a finished job, in one place.</h2>
          <ol className="mt-9 space-y-6">{STEPS.map(([t, d], i) => <li key={t} className="flex gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest font-extrabold text-white">{i + 1}</span><div><h3 className="text-lg font-extrabold">{t}</h3><p className="text-ink-muted">{d}</p></div></li>)}</ol></Reveal>
        <Reveal className="relative isolate"><div aria-hidden="true" className="absolute inset-x-0 bottom-10 top-10 -z-10 rounded-sheet bg-mint" />
          <div className="flex justify-center"><div className="animate-float"><ChatPhone /></div><div className="animate-float-slow -ml-10 mt-14 hidden sm:block"><QuotePhone /></div></div>
          <p className="relative mt-4 text-center text-xs font-semibold text-ink-muted">App preview. Names and prices are examples.</p></Reveal>
      </section>

      <section className="bg-white py-20"><div className="mx-auto max-w-6xl px-5"><h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">Hiring someone should not feel like a gamble.</h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">{WHY.map(({ Icon, title, text }, i) => <li key={title}><Reveal delay={i * 120}><span className="grid h-14 w-14 place-items-center rounded-2xl bg-mint text-forest"><Icon className="h-7 w-7" aria-hidden="true" /></span><h3 className="mt-5 text-xl font-extrabold">{title}</h3><p className="mt-2 text-ink-muted">{text}</p></Reveal></li>)}</ul></div></section>

      <section className="py-20"><div className="mx-auto max-w-6xl px-5"><Reveal><h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Whatever needs doing.</h2><p className="mt-3 text-ink-muted">Tap a service to join the waitlist for it.</p></Reveal>
        <Reveal className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">{TILES.map((t) => (
          <a key={t.photo} href="#join" data-service={t.service} className={`group relative isolate block overflow-hidden rounded-card bg-forest ${t.cls}`}>
            <Image src={`/photos/${t.photo}.jpg`} alt={t.alt} fill sizes={t.sizes} className={`object-cover ${t.pos} transition-transform duration-700 ease-deca group-hover:scale-110`} />
            <span className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/10 to-transparent" />
            <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 text-lg font-extrabold text-white md:text-xl">{t.service}<span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-forest transition-transform duration-300 group-hover:translate-x-1"><ArrowRight className="h-4 w-4" aria-hidden="true" /></span></span>
          </a>))}</Reveal></div>
        <div className="marquee-wrap mt-8 space-y-3 overflow-hidden">{[SERVICE_OPTIONS.slice(0, 9), SERVICE_OPTIONS.slice(9, 17)].map((row, r) => (
          <div key={r} className={`marquee flex w-max gap-3 ${r ? "marquee-rev" : ""}`}>{[0, 1, 2, 3].map((copy) => <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0 gap-3 last:pr-3">{row.map((x) => <li key={x} className="whitespace-nowrap rounded-control bg-white px-5 py-2.5 text-sm font-bold text-forest ring-1 ring-line">{x}</li>)}</ul>)}</div>))}</div></section>

      <section className="mx-auto max-w-6xl px-5"><Reveal className="grid overflow-hidden rounded-sheet bg-forest text-white md:grid-cols-2"><div className="relative min-h-72 overflow-hidden"><Image src="/photos/plumbing.jpg" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" /></div><div className="p-7 md:p-12"><h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Good at what you do? Get found for it.</h2><p className="mt-3 text-mint">Join as a professional and we will invite you to set up your profile before customers arrive.</p><a href="#join" data-join-pro="" className={`${cta} mt-6 bg-white text-forest`}>Join as a professional <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
        <ul className="mt-8 space-y-3 font-semibold">{PRO.map((t) => <li key={t} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-mint" aria-hidden="true" />{t}</li>)}</ul></div></Reveal></section>

      <section className="mx-auto max-w-3xl px-5 py-20"><h2 className="text-3xl font-extrabold tracking-tight">Questions</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">{FAQ.map(([q, a]) => <details key={q} className="group py-4"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="text-2xl text-forest-700 transition-transform group-open:rotate-45">+</span></summary><p className="pb-2 pr-8 text-ink-muted">{a}</p></details>)}</div>
        <p className="mt-6 text-ink-muted">Still have a question? Email <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-forest underline">{SUPPORT_EMAIL}</a>.</p>
        <a href="#join" className={`${cta} mt-8 bg-forest text-white hover:bg-forest-700`}>Join the waitlist</a></section>

      <footer className="border-t border-line bg-white"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-7 text-sm text-ink-muted"><p>© Deca Ltd. Photos are illustrative and do not show DECA professionals.</p><a href={`mailto:${SUPPORT_EMAIL}`} className="inline-flex min-h-11 items-center font-bold text-forest underline">{SUPPORT_EMAIL}</a></div></footer>
    </div>
  );
}
