"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

type Fixture = {
  home: { name: string; color: string };
  away: { name: string; color: string };
  date: string;
  status: "RESTOCK" | "NEW DROP" | "LOW STOCK";
  from: string;
};

const FIXTURES: Fixture[] = [
  {
    home: { name: "Argentina", color: "#75AADB" },
    away: { name: "Brazil", color: "#FFDF00" },
    date: "Jun 11 · Group Stage",
    status: "NEW DROP",
    from: "৳490",
  },
  {
    home: { name: "France", color: "#1E3A8A" },
    away: { name: "Germany", color: "#f4f4f6" },
    date: "Jun 14 · Group Stage",
    status: "RESTOCK",
    from: "৳540",
  },
  {
    home: { name: "Spain", color: "#C60B1E" },
    away: { name: "Portugal", color: "#9B1B1B" },
    date: "Jun 18 · Group Stage",
    status: "LOW STOCK",
    from: "৳490",
  },
  {
    home: { name: "England", color: "#f4f4f6" },
    away: { name: "Netherlands", color: "#FF6A00" },
    date: "Jun 21 · Round of 16",
    status: "NEW DROP",
    from: "৳590",
  },
];

const statusColor: Record<Fixture["status"], string> = {
  "NEW DROP": "text-accent border-accent/40",
  RESTOCK: "text-accent-2 border-accent-2/40",
  "LOW STOCK": "text-gold border-gold/40",
};

export default function Drops() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[0.9fr_1.4fr] md:px-8">
        {/* Left: heading + giant stroke text */}
        <div className="relative">
          <Reveal>
            <p className="mb-3 font-cond text-sm uppercase tracking-[0.3em] text-accent">
              Matchday Schedule
            </p>
            <h2 className="font-display text-[clamp(2.6rem,8vw,5.5rem)] leading-[0.85] tracking-tight">
              <span className="text-gradient">LATEST</span>
              <br />
              <span className="accent-gradient">DROPS</span>
            </h2>
            <p className="mt-6 max-w-xs font-cond text-muted">
              Every fixture is a sales window. We restock both nations the moment
              the whistle blows.
            </p>
          </Reveal>
          <span className="pointer-events-none absolute -left-2 bottom-0 -z-10 hidden font-display text-[11rem] leading-none text-stroke opacity-40 md:block">
            ’26
          </span>
        </div>

        {/* Right: fixture cards */}
        <div className="space-y-4">
          {FIXTURES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-panel/70 p-4 backdrop-blur transition-colors hover:border-accent/50 md:p-5"
            >
              <div className="flex min-w-0 items-center gap-3 md:gap-5">
                <span className={`shrink-0 rounded-full border px-2.5 py-1 font-cond text-[10px] uppercase tracking-widest ${statusColor[f.status]}`}>
                  {f.status}
                </span>
                <div className="flex items-center gap-2 font-cond">
                  <span className="h-3 w-3 rounded-full border border-white/20" style={{ background: f.home.color }} />
                  <span className="truncate font-display text-lg tracking-tight md:text-xl">{f.home.name}</span>
                  <span className="px-1 text-xs text-accent">VS</span>
                  <span className="h-3 w-3 rounded-full border border-white/20" style={{ background: f.away.color }} />
                  <span className="truncate font-display text-lg tracking-tight md:text-xl">{f.away.name}</span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-4 md:gap-6">
                <div className="hidden text-right font-cond text-xs uppercase tracking-widest text-muted sm:block">
                  {f.date}
                </div>
                <div className="text-right">
                  <div className="font-cond text-[10px] uppercase tracking-widest text-muted">from</div>
                  <div className="font-display text-lg text-accent md:text-xl">{f.from}</div>
                </div>
                <a
                  href="#cta"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors group-hover:bg-accent group-hover:text-black"
                  aria-label="Order"
                >
                  →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
