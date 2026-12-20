import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { KEY_STATS, type StatItem } from "../config/brand";

function AnimatedCounter({ item }: { item: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || item.isTextOnly) return;
    const duration = 1200;
    const startTime = performance.now();

    let rafId: number;
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * item.value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, item.value, item.isTextOnly]);

  return (
    <div ref={ref} className="font-serif text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl">
      {item.isTextOnly ? (
        <span className="bg-gradient-to-r from-[#111827] to-[#374151] bg-clip-text text-transparent">
          {item.displayText}
        </span>
      ) : (
        <>
          <span>{count}</span>
          <span className="text-[#C59B27]">{item.suffix}</span>
        </>
      )}
    </div>
  );
}

export function StatsBar() {
  return (
    <section
      aria-label="Key Manufacturing Statistics"
      className="relative z-10 border-b border-[#E5E7EB] bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-y divide-[#E5E7EB] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {KEY_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group relative flex flex-col justify-center px-4 py-8 sm:px-8 lg:py-10"
            >
              <div className="mb-2 h-0.5 w-8 bg-[#C59B27] transition-all duration-300 group-hover:w-14" />
              <AnimatedCounter item={stat} />
              <p className="mt-2 text-sm font-bold uppercase tracking-wider text-[#111827]">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-gray-500">{stat.sublabel}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
