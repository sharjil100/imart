"use client";

import { motion, useInView, useMotionValue, animate, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import Reveal from "./Reveal";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.floor(v).toLocaleString());

  useEffect(() => {
    if (inView) {
      const controls = animate(mv, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1] });
      return controls.stop;
    }
  }, [inView, mv, to]);

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <motion.span>{rounded}</motion.span>
      <span>{suffix}</span>
    </span>
  );
}

const STATS: { to: number; suffix?: string; label: string }[] = [
  { to: 8, label: "Nations Stocked" },
  { to: 50, suffix: "K+", label: "Units Shipped" },
  { to: 32, label: "Retail Partners" },
  { to: 48, suffix: "h", label: "Global Dispatch" },
];

export default function Legacy() {
  return (
    <section id="legacy" className="relative overflow-hidden border-y border-line py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="mb-3 font-cond text-sm uppercase tracking-[0.3em] text-accent">Our Legacy</p>
          <h2 className="font-display text-[clamp(2.2rem,6vw,5rem)] leading-[0.92] tracking-tight">
            <span className="text-gradient">NUMBERS THAT </span>
            <span className="accent-gradient">DELIVER</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-y-12 md:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border-l border-line pl-5"
            >
              <div className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none accent-gradient">
                <Counter to={s.to} suffix={s.suffix} />
              </div>
              <div className="mt-3 font-cond text-sm uppercase tracking-[0.2em] text-muted">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
