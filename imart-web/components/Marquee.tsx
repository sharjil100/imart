"use client";

type Props = {
  items: string[];
  duration?: number;
  reverse?: boolean;
  className?: string;
};

export default function Marquee({ items, duration = 30, reverse, className }: Props) {
  const row = [...items, ...items];
  return (
    <div className={`relative flex overflow-hidden ${className ?? ""}`}>
      <div
        className="flex shrink-0 animate-marquee items-center"
        style={
          {
            "--mq-dur": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
          } as React.CSSProperties
        }
      >
        {row.map((it, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6 font-display text-2xl uppercase tracking-tight text-ink/80 md:text-3xl">
              {it}
            </span>
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
