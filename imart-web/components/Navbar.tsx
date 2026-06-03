"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LEFT = [
  { label: "Collection", href: "#collection" },
  { label: "Drops", href: "#countdown" },
];
const RIGHT = [
  { label: "Wholesale", href: "#spotlight" },
  { label: "Legacy", href: "#legacy" },
];
const ALL = [...LEFT, ...RIGHT];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const Brand = (
    <a href="#top" className="flex items-center justify-center gap-2">
      <span className="grid h-7 w-7 place-items-center rounded-md bg-accent font-display text-base text-black">
        i
      </span>
      <span className="font-display text-lg tracking-[0.35em] pl-1">iMART</span>
    </a>
  );

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`mx-auto max-w-7xl px-5 transition-all duration-500 md:px-8 ${
          scrolled ? "my-3 rounded-2xl glass py-3" : "py-5"
        }`}
      >
        {/* Desktop: 3-column with centered brand (reference layout) */}
        <div className="hidden grid-cols-3 items-center md:grid">
          <nav className="flex items-center gap-8 justify-self-start">
            {LEFT.map((l) => (
              <NavLink key={l.href} {...l} />
            ))}
          </nav>

          <div className="justify-self-center">{Brand}</div>

          <nav className="flex items-center gap-8 justify-self-end">
            {RIGHT.map((l) => (
              <NavLink key={l.href} {...l} />
            ))}
            <a
              href="#cta"
              className="rounded-full bg-accent px-5 py-2 font-cond text-sm font-semibold uppercase tracking-wider text-black transition-transform hover:scale-105"
            >
              Get a Quote
            </a>
          </nav>
        </div>

        {/* Mobile: brand left, menu button right */}
        <div className="flex items-center justify-between md:hidden">
          {Brand}
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full glass"
            aria-label="Menu"
          >
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-5 bg-ink transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-5 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-5 bg-ink transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-3 overflow-hidden rounded-2xl glass md:hidden"
          >
            <div className="flex flex-col p-5">
              {ALL.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-3 font-cond uppercase tracking-widest text-muted last:border-0 hover:text-ink"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#cta"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full bg-accent py-3 text-center font-cond font-semibold uppercase tracking-wider text-black"
              >
                Get a Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="group relative font-cond text-sm uppercase tracking-widest text-muted transition-colors hover:text-ink"
    >
      {label}
      <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
    </a>
  );
}
