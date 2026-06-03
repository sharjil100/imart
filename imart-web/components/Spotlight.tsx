"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const CARDS = [
  {
    img: "/img/spotlight-fabric.png",
    kicker: "Performance Fabric",
    title: "Engineered to breathe",
    body: "Moisture-wicking micro-mesh keeps every fan match-ready in any climate.",
    span: "md:col-span-2",
  },
  {
    img: "/img/spotlight-stack.png",
    kicker: "Wholesale Ready",
    title: "Priced by the carton",
    body: "Mixed-nation cartons or single-team bulk — your margins, your call.",
    span: "",
  },
  {
    img: "/img/spotlight-locker.png",
    kicker: "Matchday Drops",
    title: "Stocked for the rush",
    body: "Deep inventory across all eight nations, replenished every week.",
    span: "",
  },
];

export default function Spotlight() {
  return (
    <section id="spotlight" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="mb-14">
        <Reveal>
          <p className="mb-3 font-cond text-sm uppercase tracking-[0.3em] text-accent">
            In the Spotlight
          </p>
          <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] tracking-tight text-gradient">
            THE iMART EDGE
          </h2>
        </Reveal>
      </div>

      <div className="grid auto-rows-[20rem] grid-cols-1 gap-6 md:grid-cols-3">
        {CARDS.map((c, i) => (
          <motion.article
            key={c.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
            className={`group relative overflow-hidden rounded-2xl border border-line ${c.span}`}
          >
            <div
              className="cine absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${c.img})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-7">
              <p className="font-cond text-xs uppercase tracking-[0.3em] text-accent">{c.kicker}</p>
              <h3 className="mt-2 font-display text-3xl leading-tight tracking-tight">{c.title}</h3>
              <p className="mt-2 max-w-sm font-cond text-muted">{c.body}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
