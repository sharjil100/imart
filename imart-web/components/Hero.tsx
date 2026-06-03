"use client";

import { motion, useScroll, useTransform, useMotionValue, useSpring, type Variants } from "framer-motion";
import { useRef } from "react";

const word: Variants = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 + i * 0.08 },
  }),
};

const PLAYERS = [
  { slug: "brazil", country: "Brazil", no: "10" },
  { slug: "argentina", country: "Argentina", no: "10" },
  { slug: "france", country: "France", no: "10" },
  { slug: "portugal", country: "Portugal", no: "7" },
  { slug: "england", country: "England", no: "9" },
  { slug: "spain", country: "Spain", no: "8" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const yPanels = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Mouse parallax for the panels (subtle 3D drift)
  const px = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const py = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set(((e.clientX - r.left) / r.width - 0.5) * -24);
    py.set(((e.clientY - r.top) / r.height - 0.5) * -16);
  };

  return (
    <section
      ref={ref}
      id="top"
      onMouseMove={onMove}
      className="relative isolate h-[100svh] min-h-[680px] overflow-hidden grain"
    >
      {/* Diagonal player panels (desktop) — full bleed */}
      <motion.div
        style={{ y: yPanels, x: px }}
        className="absolute -inset-x-10 -inset-y-12 z-0 hidden md:block"
      >
        <motion.div style={{ y: py }} className="flex h-full -skew-x-[8deg]">
          {PLAYERS.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.4 + i * 0.09 }}
              className="group relative h-full flex-1 overflow-hidden border-l-[3px] border-accent/70 transition-[flex-grow] duration-500 hover:flex-[1.7]"
            >
              <div className="absolute inset-0 skew-x-[8deg] scale-[1.3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/img/player-${p.slug}.png`}
                  alt={`${p.country} footballer in World Cup jersey`}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent" />
                <div className="absolute inset-0 bg-bg/20 transition-opacity duration-500 group-hover:opacity-0" />
              </div>
              <span className="pointer-events-none absolute bottom-24 left-1/2 -translate-x-1/2 skew-x-[8deg] font-display text-6xl text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
                {p.no}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Mobile background: single player */}
      <div className="absolute inset-0 z-0 md:hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/player-argentina.png" alt="" className="h-full w-full object-cover object-top opacity-60" />
      </div>

      {/* Left fade so the headline reads over the panels */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-bg from-[8%] via-bg/80 via-[42%] to-transparent to-[85%]" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-bg via-transparent to-bg/40" />
      {/* Top scrim so panels don't clash with the navbar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-32 bg-gradient-to-b from-bg via-bg/80 to-transparent" />

      {/* Orange matchweek pill */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7 }}
        className="absolute right-5 top-24 z-20 hidden items-center gap-3 rounded-full bg-accent px-4 py-2 font-cond text-xs font-semibold uppercase tracking-widest text-black md:flex"
      >
        <span className="h-2 w-2 animate-pulse rounded-full bg-black" />
        Matchweek Drop · Live
      </motion.div>

      <div className="relative z-10 flex h-full items-center px-5 md:pl-12 md:pr-8 lg:pl-20">
        <motion.div style={{ y: yText, opacity: fade }} className="max-w-xl">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-cond text-xs uppercase tracking-[0.25em] text-muted"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            World Cup Edition · Wholesale
          </motion.span>

          <h1 className="font-display text-[clamp(3rem,11vw,9rem)] leading-[0.86] tracking-tight">
            <span className="block overflow-hidden">
              <motion.span variants={word} custom={0} initial="hidden" animate="show" className="block text-gradient">
                HOME OF
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span variants={word} custom={1} initial="hidden" animate="show" className="block accent-gradient">
                THE GAME
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-6 max-w-md font-cond text-lg leading-relaxed text-muted"
          >
            Premium World Cup edition jerseys for the 8 greatest footballing
            nations — supplied to retailers at true wholesale prices.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.8 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#collection"
              className="rounded-full bg-accent px-7 py-3.5 font-cond font-semibold uppercase tracking-wider text-black transition-transform hover:scale-105"
            >
              Shop the Collection
            </a>
            <a
              href="#cta"
              className="rounded-full border border-line px-7 py-3.5 font-cond font-semibold uppercase tracking-wider text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Wholesale Enquiry
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-12 flex items-center gap-8 font-cond"
          >
            {[
              ["8", "Nations"],
              ["50K+", "Units Shipped"],
              ["100%", "Stitched Quality"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-2xl text-ink">{n}</div>
                <div className="text-xs uppercase tracking-widest text-muted">{l}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 font-cond text-xs uppercase tracking-[0.3em] text-muted"
      >
        <div className="flex flex-col items-center gap-2">
          Scroll
          <span className="h-10 w-px bg-gradient-to-b from-accent to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
