"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

/**
 * Scroll-scrubbed section transition: each section rises + fades (and lifts a
 * touch of blur) as it enters, settling to rest exactly when it reaches view.
 * Because it lands on identity (y:0, opacity:1) it leaves no gap with the next
 * section and doesn't interfere with child parallax once in view.
 */
export default function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 55%"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [90, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);
  const blur = useTransform(scrollYProgress, [0, 1], [8, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);

  return (
    <motion.div
      ref={ref}
      id={id}
      style={{ opacity, y, scale, filter, transformOrigin: "center top" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
