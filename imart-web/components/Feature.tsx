"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal";

export default function Feature() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const yWord = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden py-24 md:py-36">
      {/* giant background wordmark */}
      <motion.div
        style={{ y: yWord }}
        className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 text-center"
      >
        <span className="font-display text-[26vw] leading-none text-stroke opacity-60">
          CHAMPIONS
        </span>
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 md:px-8">
        <motion.div style={{ y: yImg }} className="relative mx-auto w-full max-w-md">
          <div className="absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-2/20 blur-[100px]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/feature-jersey.png"
            alt="iMART hero football jersey on display"
            className="w-full animate-float drop-shadow-2xl"
          />
        </motion.div>

        <div>
          <Reveal>
            <p className="mb-3 font-cond text-sm uppercase tracking-[0.3em] text-accent">
              Why retailers choose iMART
            </p>
            <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.88] tracking-tight">
              <span className="text-gradient">BUILT FOR</span>
              <br />
              <span className="accent-gradient">THE SHELF</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 max-w-md font-cond text-lg leading-relaxed text-muted">
              Match-grade fabrication, official-look detailing and packaging that
              sells itself. We carry deep stock so you never miss a matchday rush.
            </p>
          </Reveal>

          <div className="mt-10 space-y-5">
            {[
              ["Sublimation print", "Colour-fast, crack-proof graphics that survive the wash."],
              ["Carton-ready", "Polybagged, sized and labelled for instant retail."],
              ["Fast dispatch", "Container or courier — global freight in 48 hours."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={0.1 + i * 0.08}>
                <div className="flex gap-4 border-l-2 border-accent/40 pl-4">
                  <div>
                    <h3 className="font-display text-xl tracking-tight">{t}</h3>
                    <p className="font-cond text-muted">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
