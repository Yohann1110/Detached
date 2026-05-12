"use client";

import { useRef, ReactNode } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export interface Benefit {
  icon: ReactNode;
  title: string;
  text: string;
}

export interface SessionStep {
  duration: string;
  label: string;
  desc: string;
}

export interface CourseData {
  eyebrow: string;
  title: string;
  subtitle: string;
  level: string;
  duration: string;
  frequency: string;
  equipment: string;
  quote: string;
  description: [string, string];
  benefits: Benefit[];
  sessionSteps: SessionStep[];
  sophieNote: string;
  heroDecoration: ReactNode;
  accentColor?: string;
}

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export default function CoursePage({ data }: { data: CourseData }) {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <main className="bg-background text-text-primary overflow-x-hidden">
      <Cursor />
      <Nav />

      {/* ── HERO ── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col justify-center bg-background pt-20 overflow-hidden"
      >
        {/* Decorative blob */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-[700px] h-[700px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(124,155,126,0.07) 0%, transparent 65%)",
            }}
          />
        </div>

        {/* Hero decoration */}
        <motion.div
          className="absolute right-0 top-1/2 -translate-y-1/2 w-56 h-80 lg:w-80 lg:h-[26rem] opacity-50 pointer-events-none"
          initial={{ opacity: 0, x: 50 }}
          animate={heroInView ? { opacity: 0.5, x: 0 } : {}}
          transition={{ duration: 1.4, delay: 0.7, ease: EASE }}
        >
          {data.heroDecoration}
        </motion.div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 py-20">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={heroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-16"
          >
            <Link
              href="/"
              className="font-inter text-sm text-text-secondary hover:text-accent transition-colors duration-200 flex items-center gap-2 group w-fit"
            >
              <motion.span
                animate={{ x: [0, -3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                ←
              </motion.span>
              Retour aux cours
            </Link>
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            className="font-inter text-xs tracking-[0.25em] uppercase text-accent mb-5"
            initial={{ opacity: 0, y: 16 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
          >
            {data.eyebrow}
          </motion.p>

          {/* Title */}
          <motion.h1
            className="font-playfair font-bold text-[clamp(3rem,7vw,6.5rem)] text-text-primary leading-none mb-8"
            initial={{ opacity: 0, y: 40 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.18, ease: EASE }}
          >
            {data.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="font-inter text-lg lg:text-xl text-text-secondary max-w-lg leading-relaxed mb-12"
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.3, ease: EASE }}
          >
            {data.subtitle}
          </motion.p>

          {/* Tags */}
          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.45, ease: EASE }}
          >
            {[
              { label: data.level, icon: "◈" },
              { label: data.duration, icon: "◷" },
              { label: data.frequency, icon: "◈" },
            ].map((tag) => (
              <span
                key={tag.label}
                className="font-inter text-sm px-4 py-2 rounded-full border border-border text-text-secondary flex items-center gap-2"
              >
                <span className="text-accent text-xs">{tag.icon}</span>
                {tag.label}
              </span>
            ))}

            <Link
              href="/#pricing"
              className="font-inter text-sm font-medium px-6 py-2 rounded-full bg-accent text-white hover:bg-accent/90 transition-colors duration-200"
            >
              Réserver ce cours
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-secondary/40"
          initial={{ opacity: 0 }}
          animate={heroInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.0 }}
        >
          <motion.div
            className="w-px h-12 bg-gradient-to-b from-accent/60 to-transparent"
            animate={{ scaleY: [0, 1, 0], originY: 0 }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </section>

      {/* ── QUOTE + DESCRIPTION ── */}
      <section className="bg-background py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 items-start">
            <FadeUp className="lg:col-span-3" delay={0}>
              <div className="relative">
                <span
                  className="absolute -top-6 -left-4 font-playfair text-[6rem] text-accent/10 leading-none select-none"
                  aria-hidden
                >
                  &ldquo;
                </span>
                <blockquote className="font-playfair italic text-3xl lg:text-4xl text-text-primary leading-snug">
                  {data.quote}
                </blockquote>
              </div>
              <motion.div
                className="mt-8 h-px bg-gradient-to-r from-accent to-transparent"
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0, delay: 0.3, ease: EASE }}
              />
            </FadeUp>

            <FadeUp className="lg:col-span-2" delay={0.15}>
              <div className="flex flex-col gap-5">
                <p className="font-inter text-text-secondary leading-relaxed text-base lg:text-lg">
                  {data.description[0]}
                </p>
                <p className="font-inter text-text-secondary leading-relaxed text-base lg:text-lg">
                  {data.description[1]}
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="bg-surface py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <FadeUp className="text-center mb-16">
            <p className="font-inter text-xs tracking-[0.25em] uppercase text-accent mb-4">
              Ce que vous gagnez
            </p>
            <h2 className="font-playfair text-4xl lg:text-5xl text-text-primary">
              Les bénéfices
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.benefits.map((benefit, i) => (
              <FadeUp key={benefit.title} delay={i * 0.12}>
                <div className="group bg-background rounded-2xl p-8 border border-border hover:border-accent/40 transition-colors duration-300 h-full">
                  <div className="mb-6 p-3 w-fit rounded-xl bg-accent/8 group-hover:bg-accent/15 transition-colors duration-300">
                    {benefit.icon}
                  </div>
                  <div className="w-6 h-px bg-accent mb-5" />
                  <h3 className="font-playfair text-xl text-text-primary mb-3">
                    {benefit.title}
                  </h3>
                  <p className="font-inter text-text-secondary leading-relaxed text-sm">
                    {benefit.text}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── SESSION STEPS ── */}
      <section className="bg-dark py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <FadeUp className="mb-16">
            <p className="font-inter text-xs tracking-[0.25em] uppercase text-accent mb-4">
              Déroulement
            </p>
            <h2 className="font-playfair text-4xl lg:text-5xl text-white">
              Une séance type
            </h2>
          </FadeUp>

          <div className="relative">
            {/* Vertical line */}
            <motion.div
              className="absolute left-[2.6rem] top-0 bottom-0 w-px bg-white/8"
              initial={{ scaleY: 0, originY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: EASE }}
            />

            <div className="flex flex-col gap-0">
              {data.sessionSteps.map((step, i) => (
                <FadeUp key={step.label} delay={i * 0.1}>
                  <div className="flex gap-8 pb-10 last:pb-0 relative">
                    {/* Number circle */}
                    <div className="flex-shrink-0 w-20 flex flex-col items-center pt-1">
                      <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center z-10">
                        <span className="font-inter text-[10px] font-bold text-white">
                          {i + 1}
                        </span>
                      </div>
                      <span className="font-inter text-xs text-accent mt-2 font-medium">
                        {step.duration}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="pb-10 border-b border-white/6 last:border-0 flex-1 pt-0.5">
                      <h3 className="font-playfair text-xl text-white mb-2">
                        {step.label}
                      </h3>
                      <p className="font-inter text-white/50 leading-relaxed text-sm">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── INFOS PRATIQUES ── */}
      <section className="bg-background py-24 lg:py-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <FadeUp className="mb-12">
            <p className="font-inter text-xs tracking-[0.25em] uppercase text-accent mb-4">
              Détails
            </p>
            <h2 className="font-playfair text-4xl text-text-primary">
              Infos pratiques
            </h2>
          </FadeUp>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Niveau", value: data.level },
              { label: "Durée", value: data.duration },
              { label: "Fréquence", value: data.frequency },
              { label: "Équipement", value: data.equipment },
            ].map((info, i) => (
              <FadeUp key={info.label} delay={i * 0.08}>
                <div className="bg-surface rounded-2xl p-6 border border-border text-center">
                  <p className="font-inter text-xs text-accent tracking-wide uppercase mb-3">
                    {info.label}
                  </p>
                  <p className="font-playfair text-lg text-text-primary leading-tight">
                    {info.value}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOPHIE'S NOTE ── */}
      <section className="bg-surface py-24 lg:py-28">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <FadeUp>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #7C9B7E 0%, #5d7a5f 100%)",
                  }}
                >
                  <span className="font-playfair font-bold text-white text-lg">SL</span>
                </div>
              </div>

              <div>
                <p className="font-inter text-xs tracking-[0.2em] uppercase text-accent mb-4">
                  Le mot de Sophie
                </p>
                <blockquote className="font-playfair italic text-xl lg:text-2xl text-text-primary leading-snug mb-5">
                  &ldquo;{data.sophieNote}&rdquo;
                </blockquote>
                <p className="font-inter text-sm text-text-secondary">
                  Sophie Laurent — Professeure certifiée 200h RYT
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-dark py-24 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-[600px] h-[600px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(124,155,126,0.06) 0%, transparent 70%)",
            }}
          />
        </div>
        <FadeUp className="relative z-10 max-w-2xl mx-auto px-6 lg:px-12 text-center">
          <p className="font-inter text-xs tracking-[0.25em] uppercase text-accent mb-5">
            Prêt à commencer ?
          </p>
          <h2 className="font-playfair text-4xl lg:text-5xl text-white mb-5 leading-tight">
            Essayez ce cours.
            <br />
            <span className="text-surface/70 font-normal">Premier cours offert.</span>
          </h2>
          <p className="font-inter text-white/50 mb-10 leading-relaxed">
            Réservez maintenant. Sans engagement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@detached.fr"
              className="font-inter text-sm font-medium px-8 py-4 rounded-full bg-accent text-white hover:bg-accent/90 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(124,155,126,0.35)]"
            >
              Réserver mon cours gratuit
            </a>
            <Link
              href="/"
              className="font-inter text-sm px-8 py-4 rounded-full border border-white/20 text-white/70 hover:border-white/40 hover:text-white transition-all duration-300"
            >
              Voir tous les cours
            </Link>
          </div>
        </FadeUp>
      </section>

      <Footer />
    </main>
  );
}
