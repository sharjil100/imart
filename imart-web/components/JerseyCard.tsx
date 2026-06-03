"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Jersey } from "@/lib/jerseys";

export default function JerseyCard({ jersey, index }: { jersey: Jersey; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 200, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.08 }}
      className="group [perspective:1200px]"
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative overflow-hidden rounded-2xl border border-line bg-panel p-4 transition-colors duration-300 hover:border-accent/50"
      >
        {/* color glow */}
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
          style={{ background: `radial-gradient(circle at 50% 30%, ${jersey.colors[0]}, transparent 70%)` }}
        />

        <div className="absolute left-4 top-4 z-10 rounded-full bg-black/50 px-2.5 py-1 font-cond text-[10px] uppercase tracking-widest text-accent backdrop-blur">
          {jersey.tag}
        </div>
        <div className="absolute right-4 top-4 z-10 flex gap-1.5">
          {jersey.colors.map((c) => (
            <span key={c} className="h-3 w-3 rounded-full border border-white/20" style={{ background: c }} />
          ))}
        </div>

        <div
          className="relative aspect-square w-full"
          style={{ transform: "translateZ(40px)" }}
        >
          {/* big roster number behind the jersey */}
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[7rem] leading-none text-white/[0.05] transition-colors duration-500 group-hover:text-white/[0.09]">
            {jersey.no}
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/img/jersey-${jersey.slug}.png`}
            alt={`${jersey.country} World Cup edition football jersey`}
            className="h-full w-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        <div className="relative mt-2 flex items-end justify-between" style={{ transform: "translateZ(25px)" }}>
          <div>
            <h3 className="font-display text-2xl leading-none tracking-tight">{jersey.country}</h3>
            <p className="mt-1 font-cond text-xs uppercase tracking-widest text-muted">
              MOQ {jersey.moq}
            </p>
          </div>
          <div className="text-right">
            <div className="font-cond text-[10px] uppercase tracking-widest text-muted">from</div>
            <div className="font-display text-2xl text-accent">{jersey.price}</div>
          </div>
        </div>

        <a
          href="#cta"
          className="relative mt-4 block w-full rounded-full border border-line py-2.5 text-center font-cond text-sm uppercase tracking-wider text-ink transition-colors hover:bg-accent hover:text-black"
          style={{ transform: "translateZ(25px)" }}
        >
          Request Bulk Price
        </a>
      </motion.div>
    </motion.div>
  );
}
