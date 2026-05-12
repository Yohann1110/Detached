"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const LeafSVG = () => (
  <svg
    viewBox="0 0 280 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <path
      d="M140 380 C140 380 20 280 20 160 C20 80 80 20 140 20 C200 20 260 80 260 160 C260 280 140 380 140 380Z"
      stroke="#7C9B7E"
      strokeWidth="1.5"
      fill="none"
      opacity="0.4"
    />
    <path
      d="M140 380 C140 380 50 300 50 180 C50 100 90 40 140 40 C190 40 230 100 230 180 C230 300 140 380 140 380Z"
      stroke="#7C9B7E"
      strokeWidth="1"
      fill="none"
      opacity="0.25"
    />
    <line x1="140" y1="380" x2="140" y2="20" stroke="#7C9B7E" strokeWidth="1" opacity="0.3" />
    <path d="M140 200 Q100 160 80 120" stroke="#7C9B7E" strokeWidth="0.8" fill="none" opacity="0.35" />
    <path d="M140 200 Q180 160 200 120" stroke="#7C9B7E" strokeWidth="0.8" fill="none" opacity="0.35" />
    <path d="M140 260 Q110 230 95 200" stroke="#7C9B7E" strokeWidth="0.8" fill="none" opacity="0.3" />
    <path d="M140 260 Q170 230 185 200" stroke="#7C9B7E" strokeWidth="0.8" fill="none" opacity="0.3" />
  </svg>
);

const words1 = ["Revenez"];
const words2 = ["à", "l'essentiel."];

const wordVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.8,
      ease: EASE,
    },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Background circle */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(124,155,126,0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Leaf decoration right */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-52 h-72 lg:w-72 lg:h-96 opacity-60"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 0.6, x: 0 }}
        transition={{ duration: 1.4, delay: 0.8, ease: EASE }}
      >
        <LeafSVG />
      </motion.div>

      {/* Leaf decoration left (mirrored, smaller) */}
      <motion.div
        className="absolute left-0 bottom-1/4 w-28 h-40 lg:w-40 lg:h-56 opacity-30 scale-x-[-1]"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 0.3, x: 0 }}
        transition={{ duration: 1.4, delay: 1.0, ease: EASE }}
      >
        <LeafSVG />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
        {/* Eyebrow */}
        <motion.p
          className="font-inter text-xs tracking-[0.25em] uppercase text-accent mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Studio de yoga · Paris
        </motion.p>

        {/* H1 */}
        <h1 className="font-playfair font-bold leading-none mb-8">
          <div className="overflow-hidden">
            <div className="flex justify-center gap-[0.25em] flex-wrap">
              {words1.map((word, i) => (
                <motion.span
                  key={word}
                  custom={i + 2}
                  variants={wordVariants}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  className="text-[clamp(3.5rem,9vw,8rem)] text-text-primary block"
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </div>
          <div className="overflow-hidden mt-1">
            <div className="flex justify-center gap-[0.25em] flex-wrap">
              {words2.map((word, i) => (
                <motion.span
                  key={word}
                  custom={i + 3}
                  variants={wordVariants}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  className="text-[clamp(3.5rem,9vw,8rem)] text-text-primary"
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </div>
        </h1>

        {/* Subtitle */}
        <motion.p
          className="font-inter text-lg lg:text-xl text-text-secondary max-w-xl mx-auto leading-relaxed mb-12"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          Un espace pour ralentir, respirer et retrouver l&apos;équilibre.
          <br className="hidden md:block" />
          Cours de yoga pour tous les niveaux.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <a
            href="#courses"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#courses")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="font-inter text-sm font-medium px-8 py-4 rounded-full border-2 border-text-primary text-text-primary hover:bg-text-primary hover:text-background transition-all duration-300 tracking-wide"
          >
            Découvrir nos cours
          </a>
          <a
            href="#philosophy"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#philosophy")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="font-inter text-sm text-text-secondary hover:text-text-primary transition-colors duration-200 flex items-center gap-2"
          >
            En savoir plus
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              ↓
            </motion.span>
          </a>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
