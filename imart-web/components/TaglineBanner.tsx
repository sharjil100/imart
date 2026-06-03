"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function TaglineBanner({
  lead,
  highlight,
  trail,
}: {
  lead: string;
  highlight: string;
  trail: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section ref={ref} className="relative overflow-hidden border-y border-line py-20 md:py-28">
      <motion.h2
        style={{ x }}
        className="text-center font-display text-[clamp(1.8rem,6vw,5rem)] leading-[0.95] tracking-tight"
      >
        <span className="text-gradient">{lead} </span>
        <span className="accent-gradient">{highlight}</span>
        <span className="text-gradient"> {trail}</span>
      </motion.h2>
    </section>
  );
}
