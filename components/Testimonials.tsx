"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const testimonials = [
  {
    quote:
      "J'ai essayé beaucoup de studios. Chez Detached, je me sens enfin à ma place.",
    name: "Marie",
    age: "34 ans",
    since: "pratique depuis 1 an",
  },
  {
    quote:
      "Sophie a une façon unique de rendre le yoga accessible. Je repars toujours transformée.",
    name: "Julien",
    age: "28 ans",
    since: "pratique depuis 6 mois",
  },
  {
    quote:
      "Le cours de Yin le vendredi soir est devenu mon rituel. Indispensable.",
    name: "Camille",
    age: "41 ans",
    since: "pratique depuis 2 ans",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.7,
      ease: EASE,
    },
  }),
};

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="bg-surface py-28 lg:py-36">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-inter text-xs tracking-[0.25em] uppercase text-accent mb-4">
            Ils témoignent
          </p>
          <h2 className="font-playfair text-4xl lg:text-5xl text-text-primary">
            Ce qu&apos;ils disent
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="bg-background rounded-2xl p-8 lg:p-10 border border-border relative overflow-hidden group hover:border-accent/30 transition-colors duration-300"
            >
              {/* Decorative quote */}
              <span
                className="absolute top-4 right-6 font-playfair text-7xl text-accent/20 leading-none select-none pointer-events-none"
                aria-hidden
              >
                &ldquo;
              </span>

              {/* Quote text */}
              <blockquote className="font-playfair italic text-text-primary text-lg leading-relaxed mb-8 relative z-10">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Separator */}
              <div className="w-8 h-px bg-accent mb-6" />

              {/* Attribution */}
              <div>
                <p className="font-inter font-medium text-text-primary text-sm">
                  — {t.name}, {t.age}
                </p>
                <p className="font-inter text-text-secondary text-xs mt-1 tracking-wide">
                  {t.since}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
