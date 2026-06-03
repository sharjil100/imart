"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ImageBanner({
  image,
  lead,
  highlight,
  align = "left",
}: {
  image: string;
  lead: string;
  highlight: string;
  align?: "left" | "center";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} className="relative isolate h-[58vh] min-h-[420px] overflow-hidden border-y border-line">
      <motion.div style={{ y }} className="absolute inset-0 z-0 scale-125">
        <div
          className="cine absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/55 to-bg/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/60" />
      </motion.div>

      <div
        className={`relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 md:px-8 ${
          align === "center" ? "justify-center text-center" : ""
        }`}
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl font-display text-[clamp(2.4rem,7vw,6rem)] leading-[0.9] tracking-tight"
        >
          <span className="text-gradient">{lead} </span>
          <span className="accent-gradient">{highlight}</span>
        </motion.h2>
      </div>
    </section>
  );
}
