"use client";
import { useEffect, useRef, useState } from "react";

/** Fades content in as it scrolls into view. It is visible without JavaScript; only off-screen content is hidden first. */
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<boolean | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top > window.innerHeight) setShown(false);
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} data-shown={shown ?? undefined} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</div>;
}

const WORDS = ["plumber", "electrician", "carpenter", "cleaner", "AC technician", "painter"];
export function RotatingTrade() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2200);
    return () => clearInterval(t);
  }, []);
  return <><span className="sr-only">professional</span><span key={i} aria-hidden="true" className="word font-extrabold text-white">{WORDS[i]}</span></>;
}
