"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { jerseys } from "@/lib/jerseys";
import JerseyCard from "./JerseyCard";
import Reveal from "./Reveal";

export default function Collection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const xWord = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section id="collection" ref={ref} className="relative isolate overflow-hidden py-24 md:py-32">
      {/* Giant wordmark behind the roster (reference IRONCLAD treatment) */}
      <motion.div
        style={{ x: xWord }}
        className="pointer-events-none absolute inset-x-0 top-28 z-0 select-none text-center md:top-40"
      >
        <span className="font-display text-[24vw] leading-none text-stroke opacity-50">
          THE SQUAD
        </span>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="mb-3 font-cond text-sm uppercase tracking-[0.3em] text-accent">
              The Collection
            </p>
            <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] tracking-tight">
              <span className="text-gradient">EIGHT NATIONS,</span>
              <br />
              <span className="accent-gradient">ONE SUPPLIER</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="max-w-sm">
            <p className="font-cond text-muted">
              Each jersey is cut from breathable performance mesh, sublimation-printed
              and double-stitched. Built to sell off the shelf — priced to move by the carton.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {jerseys.map((j, i) => (
            <JerseyCard key={j.slug} jersey={j} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
