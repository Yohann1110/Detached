"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function useCountUp(target: number, duration: number, active: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);

  return value;
}

const stats = [
  { value: 200, suffix: "+", label: "élèves" },
  { value: 6, suffix: " ans", label: "de pratique" },
  { value: 15, suffix: "", label: "cours par semaine" },
];

function StatItem({ stat, active }: { stat: (typeof stats)[0]; active: boolean }) {
  const count = useCountUp(stat.value, 1800, active);
  return (
    <div className="border-b border-white/10 pb-10 last:border-0 last:pb-0">
      <div className="font-playfair text-6xl lg:text-7xl text-white font-bold mb-2 tabular-nums">
        {count}
        <span className="text-accent">{stat.suffix}</span>
      </div>
      <p className="font-inter text-white/60 text-lg tracking-wide">{stat.label}</p>
    </div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="bg-dark py-28 lg:py-36 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Left: quote */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div className="relative">
              {/* Decorative quote mark */}
              <span
                className="absolute -top-8 -left-6 font-playfair text-[8rem] text-white/5 leading-none select-none"
                aria-hidden
              >
                &ldquo;
              </span>
              <blockquote className="font-playfair text-3xl lg:text-4xl xl:text-5xl text-white leading-tight italic">
                Le yoga n&apos;est pas
                <br />
                une performance.
                <br />
                <span className="text-surface/80 not-italic font-normal">
                  C&apos;est une pratique.
                </span>
              </blockquote>
            </div>

            {/* Decorative line */}
            <motion.div
              className="mt-10 h-px bg-gradient-to-r from-accent to-transparent"
              initial={{ scaleX: 0, originX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.4, ease: EASE }}
            />
          </motion.div>

          {/* Right: stats */}
          <motion.div
            className="lg:col-span-2 flex flex-col gap-10"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          >
            {stats.map((stat) => (
              <StatItem key={stat.label} stat={stat} active={inView} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
