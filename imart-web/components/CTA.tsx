"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Reveal from "./Reveal";

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-10%"]);
  const [sent, setSent] = useState(false);

  return (
    <section id="cta" ref={ref} className="relative isolate overflow-hidden py-24 md:py-32">
      <motion.div style={{ y }} className="absolute inset-0 z-0 opacity-40">
        <div className="cine h-full w-full bg-[url(/img/hero-stadium.png)] bg-cover bg-center" />
      </motion.div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-bg via-bg/80 to-bg" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
        <Reveal>
          <p className="mb-3 font-cond text-sm uppercase tracking-[0.3em] text-accent">
            Become a stockist
          </p>
          <h2 className="font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.88] tracking-tight">
            <span className="text-gradient">LET&apos;S TALK</span>
            <br />
            <span className="accent-gradient">WHOLESALE</span>
          </h2>
          <p className="mt-6 max-w-md font-cond text-lg text-muted">
            Tell us your nations and volumes. We&apos;ll send a tiered price list
            and a sample carton within one business day.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-3xl glass p-6 md:p-8"
          >
            {sent ? (
              <div className="flex h-64 flex-col items-center justify-center text-center">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-accent font-display text-2xl text-black">
                  ✓
                </div>
                <h3 className="mt-4 font-display text-2xl">Request received</h3>
                <p className="mt-1 font-cond text-muted">Our wholesale desk will be in touch shortly.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required placeholder="Full name" className="w-full rounded-xl border border-line bg-bg/60 px-4 py-3 font-cond outline-none placeholder:text-muted focus:border-accent" />
                  <input required type="email" placeholder="Work email" className="w-full rounded-xl border border-line bg-bg/60 px-4 py-3 font-cond outline-none placeholder:text-muted focus:border-accent" />
                </div>
                <input placeholder="Company / store" className="w-full rounded-xl border border-line bg-bg/60 px-4 py-3 font-cond outline-none placeholder:text-muted focus:border-accent" />
                <textarea rows={3} placeholder="Which nations & quantities?" className="w-full resize-none rounded-xl border border-line bg-bg/60 px-4 py-3 font-cond outline-none placeholder:text-muted focus:border-accent" />
                <button className="w-full rounded-full bg-accent py-3.5 font-cond font-semibold uppercase tracking-wider text-black transition-transform hover:scale-[1.02]">
                  Send Enquiry
                </button>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
