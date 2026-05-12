"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const pillars = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <circle cx="24" cy="24" r="20" stroke="#7C9B7E" strokeWidth="1.5" />
        <path d="M24 14 L24 34" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 24 Q19 20 24 24 Q29 28 34 24" stroke="#7C9B7E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
    title: "Ralentir",
    text: "Apprendre à faire une pause dans un monde qui va trop vite.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <path d="M24 8 C24 8 14 16 14 26 C14 32 18.5 37 24 37 C29.5 37 34 32 34 26 C34 16 24 8 24 8Z" stroke="#7C9B7E" strokeWidth="1.5" fill="none" />
        <path d="M24 37 L24 44" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M18 22 Q21 26 24 22 Q27 18 30 22" stroke="#7C9B7E" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      </svg>
    ),
    title: "Respirer",
    text: "La respiration comme ancre. Toujours disponible, toujours là.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <path d="M24 6 C24 6 8 18 8 30 C8 38 15 44 24 44 C33 44 40 38 40 30 C40 18 24 6 24 6Z" stroke="#7C9B7E" strokeWidth="1.5" fill="none" />
        <path d="M16 28 Q20 32 24 28 Q28 24 32 28" stroke="#7C9B7E" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M20 20 Q22 23 24 20 Q26 17 28 20" stroke="#7C9B7E" strokeWidth="1" fill="none" strokeLinecap="round" />
      </svg>
    ),
    title: "Lâcher prise",
    text: "Accueillir ce qui est. Sans forcer, sans juger.",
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

export default function Philosophy() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="philosophy" ref={ref} className="bg-surface py-28 lg:py-36">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-inter text-xs tracking-[0.25em] uppercase text-accent mb-4">
            Notre philosophie
          </p>
          <h2 className="font-playfair text-4xl lg:text-5xl text-text-primary">
            Notre approche
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="group text-center p-8 lg:p-10"
            >
              <div className="flex justify-center mb-8 transition-transform duration-300 group-hover:scale-110">
                {pillar.icon}
              </div>

              <div className="w-8 h-px bg-accent mx-auto mb-6 transition-all duration-300 group-hover:w-16" />

              <h3 className="font-playfair text-2xl text-text-primary mb-4">
                {pillar.title}
              </h3>
              <p className="font-inter text-text-secondary leading-relaxed text-base">
                {pillar.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
