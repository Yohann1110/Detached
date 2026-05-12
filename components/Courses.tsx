"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const BranchIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <path d="M24 42 L24 10" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M24 28 Q16 22 12 14" stroke="#7C9B7E" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    <path d="M24 28 Q32 22 36 14" stroke="#7C9B7E" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    <path d="M24 20 Q18 16 15 10" stroke="#7C9B7E" strokeWidth="1" fill="none" strokeLinecap="round" />
    <path d="M24 20 Q30 16 33 10" stroke="#7C9B7E" strokeWidth="1" fill="none" strokeLinecap="round" />
    <circle cx="12" cy="13" r="2" fill="#7C9B7E" opacity="0.5" />
    <circle cx="36" cy="13" r="2" fill="#7C9B7E" opacity="0.5" />
    <circle cx="15" cy="9" r="1.5" fill="#C4956A" opacity="0.6" />
    <circle cx="33" cy="9" r="1.5" fill="#C4956A" opacity="0.6" />
  </svg>
);

const FlowIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <path d="M8 24 Q16 14 24 24 Q32 34 40 24" stroke="#7C9B7E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M8 32 Q16 22 24 32 Q32 42 40 32" stroke="#7C9B7E" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.5" />
    <path d="M8 16 Q16 6 24 16 Q32 26 40 16" stroke="#7C9B7E" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.5" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <path d="M32 24 C32 32.8 25.3 40 17 40 C14.2 40 11.6 39.2 9.4 37.8 C13.2 41.8 18.8 44 25 44 C36.1 44 45 35.1 45 24 C45 13.8 38.1 5.4 28.8 3.4 C30.8 9.3 32 16.4 32 24Z" stroke="#7C9B7E" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="38" cy="12" r="1.5" fill="#C4956A" opacity="0.7" />
    <circle cx="34" cy="8" r="1" fill="#C4956A" opacity="0.5" />
    <circle cx="42" cy="18" r="1" fill="#7C9B7E" opacity="0.5" />
  </svg>
);

const LotusIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <path d="M24 38 C24 38 10 32 10 20 C10 14 16 10 24 10 C32 10 38 14 38 20 C38 32 24 38 24 38Z" stroke="#7C9B7E" strokeWidth="1.5" fill="none" />
    <path d="M24 38 C24 38 6 30 6 16 C6 10 13 7 20 10" stroke="#7C9B7E" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.6" />
    <path d="M24 38 C24 38 42 30 42 16 C42 10 35 7 28 10" stroke="#7C9B7E" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.6" />
    <line x1="24" y1="38" x2="24" y2="42" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const courses = [
  {
    icon: <BranchIcon />,
    title: "Hatha Yoga",
    text: "La base. Des postures lentes et conscientes pour construire force et souplesse.",
    level: "Tous niveaux",
    duration: "75 min",
    bg: "bg-background",
    href: "/cours/hatha",
  },
  {
    icon: <FlowIcon />,
    title: "Vinyasa Flow",
    text: "Un enchaînement fluide, synchronisé avec le souffle. Énergisant et libérateur.",
    level: "Intermédiaire",
    duration: "60 min",
    bg: "bg-surface",
    href: "/cours/vinyasa",
  },
  {
    icon: <MoonIcon />,
    title: "Yin Yoga",
    text: "Des postures tenues longtemps, en profondeur. Pour lâcher prise vraiment.",
    level: "Tous niveaux",
    duration: "75 min",
    bg: "bg-surface",
    href: "/cours/yin",
  },
  {
    icon: <LotusIcon />,
    title: "Méditation & Pranayama",
    text: "Techniques de respiration et de méditation guidée. Pour l'esprit autant que le corps.",
    level: "Tous niveaux",
    duration: "45 min",
    bg: "bg-background",
    href: "/cours/meditation",
  },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.7,
      ease: EASE,
    },
  }),
};

export default function Courses() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="courses" ref={ref} className="bg-background py-28 lg:py-36">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-inter text-xs tracking-[0.25em] uppercase text-accent mb-4">
            Les disciplines
          </p>
          <h2 className="font-playfair text-4xl lg:text-5xl text-text-primary">
            Ce qu&apos;on pratique
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={course.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
            <Link
              href={course.href}
              className={`group block ${course.bg} border border-border rounded-2xl p-8 lg:p-10 cursor-none hover:border-accent transition-all duration-300 hover:shadow-[0_8px_30px_rgba(124,155,126,0.1)]`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 rounded-xl bg-accent/8 group-hover:bg-accent/15 transition-colors duration-300">
                  {course.icon}
                </div>
                <div className="text-right">
                  <span className="font-inter text-xs text-accent tracking-wide block mb-1">
                    {course.level}
                  </span>
                  <span className="font-inter text-xs text-text-secondary tracking-wide">
                    {course.duration}
                  </span>
                </div>
              </div>

              <h3 className="font-playfair text-2xl text-text-primary mb-3">
                {course.title}
              </h3>
              <p className="font-inter text-text-secondary leading-relaxed">
                {course.text}
              </p>

              <div className="mt-6 flex items-center gap-2 text-accent group-hover:gap-4 transition-all duration-300">
                <span className="font-inter text-sm font-medium">En savoir plus</span>
                <span className="text-sm">→</span>
              </div>
            </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
