"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const certifications = [
  "Certifiée Yoga Alliance 200h RYT",
  "Formation Yin Yoga — Bernard Bouanchaud",
  "Pranayama & Méditation Vipassana",
];

const CheckIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0 mt-0.5">
    <circle cx="10" cy="10" r="9" stroke="#7C9B7E" strokeWidth="1.5" />
    <path d="M6 10 L9 13 L14 7" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="bg-background py-28 lg:py-36">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: photo placeholder */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div
              className="relative w-full aspect-[3/4] max-w-md mx-auto"
              style={{
                borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
                background: "linear-gradient(135deg, #7C9B7E 0%, #5d7a5f 100%)",
                overflow: "hidden",
              }}
            >
              {/* Initials */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                  className="font-playfair font-bold text-white/90 select-none"
                  style={{ fontSize: "clamp(4rem, 10vw, 7rem)" }}
                >
                  SL
                </span>
                <span className="font-inter text-white/50 text-sm tracking-widest uppercase mt-2">
                  Sophie Laurent
                </span>
              </div>

              {/* Subtle texture overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 30% 30%, rgba(255,255,255,0.12) 0%, transparent 60%)",
                }}
              />
            </div>

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-4 -right-4 lg:bottom-6 lg:right-0 bg-background border border-border rounded-2xl px-5 py-4 shadow-lg"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center">
                  <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
                    <path d="M10 2 L12.4 7.3 L18 8 L14 12 L14.9 18 L10 15.3 L5.1 18 L6 12 L2 8 L7.6 7.3 Z" stroke="#7C9B7E" strokeWidth="1.2" fill="none" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <p className="font-inter text-xs text-text-secondary">Certifiée</p>
                  <p className="font-inter text-sm font-medium text-text-primary">200h RYT</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: text */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          >
            <p className="font-inter text-xs tracking-[0.25em] uppercase text-accent mb-4">
              Votre guide
            </p>
            <h2 className="font-playfair text-4xl lg:text-5xl text-text-primary mb-6 leading-tight">
              Sophie Laurent
            </h2>
            <p className="font-inter text-text-secondary leading-relaxed mb-8 text-base lg:text-lg">
              Professeure certifiée 200h RYT. Formée à Mysore en Inde, Sophie enseigne depuis 6 ans
              une pratique douce et accessible. Son approche : vous retrouver là où vous êtes, pas où
              vous pensez devoir être.
            </p>

            {/* Separator */}
            <div className="w-12 h-px bg-border mb-8" />

            {/* Certifications */}
            <ul className="flex flex-col gap-4">
              {certifications.map((cert, i) => (
                <motion.li
                  key={cert}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                >
                  <CheckIcon />
                  <span className="font-inter text-text-primary text-sm leading-relaxed">
                    {cert}
                  </span>
                </motion.li>
              ))}
            </ul>

            {/* CTA */}
            <motion.div
              className="mt-10"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.75 }}
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-inter text-sm font-medium text-accent hover:text-text-primary transition-colors duration-200 flex items-center gap-2 group"
              >
                Réserver avec Sophie
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
