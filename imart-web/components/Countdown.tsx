"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";

// World Cup kickoff target — drives the live countdown.
const TARGET = new Date("2026-06-11T16:00:00Z").getTime();

function diff() {
  const ms = Math.max(0, TARGET - Date.now());
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return { d, h, m, s };
}

function Unit({ value, label }: { value: number; label: string }) {
  const str = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex gap-1 rounded-2xl border border-line bg-panel/80 px-4 py-5 backdrop-blur md:px-7 md:py-7">
        <div className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
        {str.split("").map((ch, i) => (
          <div key={i} className="relative h-[1em] w-[0.62em] overflow-hidden font-display text-5xl leading-none text-ink md:text-7xl">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={ch}
                initial={{ y: "-100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "100%", opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {ch}
              </motion.span>
            </AnimatePresence>
          </div>
        ))}
      </div>
      <span className="mt-3 font-cond text-xs uppercase tracking-[0.3em] text-muted">{label}</span>
    </div>
  );
}

export default function Countdown() {
  const [t, setT] = useState<ReturnType<typeof diff> | null>(null);

  useEffect(() => {
    setT(diff());
    const id = setInterval(() => setT(diff()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="countdown" className="relative isolate overflow-hidden py-24 md:py-32">
      <div className="absolute left-1/2 top-1/2 z-0 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 text-center md:px-8">
        <Reveal>
          <p className="mb-3 font-cond text-sm uppercase tracking-[0.3em] text-accent">
            Stock up before the whistle
          </p>
          <h2 className="font-display text-[clamp(2.2rem,6vw,5rem)] leading-[0.92] tracking-tight text-gradient">
            COUNTDOWN TO KICKOFF
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12 flex items-start justify-center gap-3 md:gap-6">
            {t ? (
              <>
                <Unit value={t.d} label="Days" />
                <span className="pt-5 font-display text-4xl text-accent md:pt-7 md:text-6xl">:</span>
                <Unit value={t.h} label="Hours" />
                <span className="pt-5 font-display text-4xl text-accent md:pt-7 md:text-6xl">:</span>
                <Unit value={t.m} label="Minutes" />
                <span className="pt-5 font-display text-4xl text-accent md:pt-7 md:text-6xl">:</span>
                <Unit value={t.s} label="Seconds" />
              </>
            ) : (
              <div className="h-32" />
            )}
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <a
            href="#cta"
            className="mt-12 inline-block rounded-full bg-accent px-8 py-3.5 font-cond font-semibold uppercase tracking-wider text-black transition-transform hover:scale-105"
          >
            Reserve Your Stock
          </a>
        </Reveal>
      </div>
    </section>
  );
}
