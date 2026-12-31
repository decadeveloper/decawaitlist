import { Check, FileText, ShieldCheck } from "lucide-react";

function Frame({ children }: { children: React.ReactNode }) {
  return <div aria-hidden="true" className="relative w-[15.5rem] rounded-[2.4rem] bg-forest-900 p-2.5 shadow-lift"><div className="absolute left-1/2 top-4 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-forest-900" /><div className="h-[27rem] overflow-hidden rounded-[1.9rem] bg-canvas">{children}</div></div>;
}
function Bubble({ mine, children, time, d }: { d: number; mine?: boolean; children: React.ReactNode; time: string }) {
  return <div style={{ animationDelay: `${d}s` }} className={`pop w-fit max-w-[85%] rounded-2xl px-3 py-2 text-[11px] leading-snug shadow-soft ${mine ? "ml-auto rounded-br-md bg-forest text-white" : "rounded-bl-md bg-white text-ink"}`}>{children}<span className={`mt-0.5 block text-right text-[9px] ${mine ? "text-mint" : "text-ink-muted"}`}>{time}</span></div>;
}
export function ChatPhone() {
  return (
    <Frame>
      <div className="flex items-center gap-2 bg-forest px-4 pb-3 pt-10 text-white"><span className="grid h-9 w-9 place-items-center rounded-full bg-mint text-xs font-extrabold text-forest">CO</span><div className="leading-tight"><p className="text-xs font-extrabold">Chidi, plumber</p><p className="mt-0.5 flex items-center gap-1 text-[10px] text-mint"><ShieldCheck className="h-3 w-3" />Identity verified</p></div></div>
      <div className="h-full space-y-2.5 bg-mint-100 px-3 py-4">
        <Bubble mine d={0.3} time="9:02">Hello, my kitchen tap is leaking. Can you come this week?</Bubble>
        <Bubble d={1.3} time="9:05">Yes, Thursday works. Can you send me a photo of it?</Bubble>
        <Bubble mine d={2.3} time="9:06">Sure, sending it now.</Bubble>
        <p style={{ animationDelay: "3.2s" }} className="pop mx-auto w-fit rounded-full bg-white px-3 py-1 text-[10px] font-bold text-forest">Quotation received</p>
        <Bubble d={4.1} time="9:20">That is the full cost, parts included. Approve it if you are happy.</Bubble>
      </div>
    </Frame>
  );
}
export function QuotePhone() {
  return (
    <Frame>
      <div className="bg-forest px-4 pb-3 pt-10 text-white"><p className="text-[10px] text-mint">Quotation</p><p className="text-sm font-extrabold">Leaking kitchen tap</p></div>
      <div className="space-y-3 p-3 text-[11px]">
        <div className="rounded-2xl bg-white p-3 shadow-soft"><p className="mb-1 flex items-center gap-1.5 font-extrabold text-forest"><FileText className="h-3.5 w-3.5" />Cost breakdown</p>{[["Labour", "₦15,000"], ["Materials", "₦2,000"]].map(([a, b]) => <p key={a} className="flex justify-between border-b border-line py-1.5"><span>{a}</span><span>{b}</span></p>)}<p className="flex justify-between pt-2 text-xs font-extrabold"><span>Total</span><span className="text-forest">₦17,000</span></p></div>
        <div className="grid grid-cols-2 gap-2 text-center text-xs font-extrabold leading-10"><span className="rounded-full bg-forest text-white">Approve</span><span className="rounded-full bg-white text-forest ring-2 ring-inset ring-forest">Decline</span></div>
        <div className="rounded-2xl bg-mint-100 p-3"><p className="mb-1.5 font-extrabold text-forest">Your job</p>{["Requested", "Quote received", "Approved", "Completed"].map((s, i) => <p key={s} className="flex items-center gap-2 py-1"><span className={`grid h-4 w-4 place-items-center rounded-full ${i < 2 ? "bg-forest text-white" : "bg-white"}`}>{i < 2 && <Check className="h-2.5 w-2.5" />}</span><span className={i < 2 ? "font-bold" : "text-ink-muted"}>{s}</span></p>)}</div>
      </div>
    </Frame>
  );
}
