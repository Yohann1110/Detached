"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={ref} className="bg-dark py-28 lg:py-36 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(124,155,126,0.06) 0%, transparent 70%)",
          }}
        />
        {/* Decorative leaf lines */}
        <svg
          viewBox="0 0 300 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-80 opacity-5"
        >
          <path d="M150 380 C150 380 30 280 30 160 C30 80 90 20 150 20 C210 20 270 80 270 160 C270 280 150 380 150 380Z" stroke="white" strokeWidth="2" fill="none" />
          <line x1="150" y1="380" x2="150" y2="20" stroke="white" strokeWidth="1.5" />
        </svg>
        <svg
          viewBox="0 0 300 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-80 opacity-5 scale-x-[-1]"
        >
          <path d="M150 380 C150 380 30 280 30 160 C30 80 90 20 150 20 C210 20 270 80 270 160 C270 280 150 380 150 380Z" stroke="white" strokeWidth="2" fill="none" />
          <line x1="150" y1="380" x2="150" y2="20" stroke="white" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-12 text-center">
        <motion.p
          className="font-inter text-xs tracking-[0.25em] uppercase text-accent mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          Commencer
        </motion.p>

        <motion.h2
          className="font-playfair text-4xl lg:text-5xl xl:text-6xl text-white mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Votre première séance
          <br />
          vous attend.
        </motion.h2>

        <motion.p
          className="font-inter text-white/60 text-lg mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          Réservez maintenant. Premier cours offert.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <a
            href="mailto:hello@detached.fr"
            className="font-inter text-sm font-medium px-8 py-4 rounded-full bg-accent text-white hover:bg-accent/90 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(124,155,126,0.4)]"
          >
            Réserver mon cours gratuit
          </a>
        </motion.div>

        <motion.div
          className="mt-8"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          <a
            href="mailto:hello@detached.fr"
            className="font-inter text-sm text-white/40 hover:text-white/70 transition-colors duration-200"
          >
            hello@detached.fr
          </a>
        </motion.div>
      </div>
    </section>
  );
}
