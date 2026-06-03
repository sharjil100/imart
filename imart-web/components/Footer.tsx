"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line pt-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 pb-16 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-accent font-display text-xl text-black">i</span>
              <span className="font-display text-2xl tracking-tight">iMART</span>
            </div>
            <p className="mt-4 max-w-sm font-cond text-muted">
              World Cup edition football jerseys, supplied to retailers worldwide
              at true wholesale prices.
            </p>
          </div>

          {[
            ["Shop", ["Collection", "New Drops", "Bulk Cartons", "Size Charts"]],
            ["Company", ["Wholesale", "Shipping", "About iMART", "Contact"]],
          ].map(([title, links]) => (
            <div key={title as string}>
              <h4 className="font-cond text-sm uppercase tracking-[0.3em] text-muted">{title as string}</h4>
              <ul className="mt-4 space-y-2.5">
                {(links as string[]).map((l) => (
                  <li key={l}>
                    <a href="#" className="font-cond text-ink/80 transition-colors hover:text-accent">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-line py-6 md:flex-row">
          <p className="font-cond text-sm text-muted">© 2026 iMART. Demo concept. All jerseys for illustration.</p>
          <div className="flex gap-5 font-cond text-sm text-muted">
            <a href="#" className="hover:text-accent">Instagram</a>
            <a href="#" className="hover:text-accent">X</a>
            <a href="#" className="hover:text-accent">WhatsApp</a>
          </div>
        </div>
      </div>

      {/* giant wordmark */}
      <div className="relative h-[14vw] overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-x-0 bottom-[-2vw] text-center">
          <span className="font-display text-[20vw] leading-none accent-gradient">iMART</span>
        </motion.div>
      </div>
    </footer>
  );
}
