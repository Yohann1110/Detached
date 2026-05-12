"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const plans = [
  {
    name: "Cours à l'unité",
    price: "25",
    currency: "CHF",
    description: "Venez découvrir. Sans engagement.",
    features: ["1 cours au choix", "Tous niveaux", "Réservation en ligne"],
    featured: false,
  },
  {
    name: "Carte 5 cours",
    price: "110",
    currency: "CHF",
    description: "L'option idéale pour commencer régulièrement.",
    features: ["5 cours au choix", "Valable 3 mois", "Tous niveaux", "Réservation prioritaire"],
    featured: true,
    badge: "Le plus choisi",
  },
  {
    name: "Abonnement mensuel",
    price: "180",
    currency: "CHF",
    description: "Cours illimités. Pour aller plus loin.",
    features: [
      "Cours illimités",
      "Sans engagement",
      "Accès à tous les niveaux",
      "Réservation prioritaire",
    ],
    featured: false,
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

const CheckSmall = () => (
  <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 flex-shrink-0 mt-0.5">
    <path d="M3 8 L6.5 11.5 L13 4.5" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" ref={ref} className="bg-background py-28 lg:py-36">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-inter text-xs tracking-[0.25em] uppercase text-accent mb-4">
            Tarification
          </p>
          <h2 className="font-playfair text-4xl lg:text-5xl text-text-primary mb-4">
            Nos tarifs
          </h2>
          <p className="font-inter text-text-secondary">
            Simple, transparent, sans mauvaise surprise.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.featured
                  ? "border-2 border-accent bg-background shadow-[0_8px_40px_rgba(124,155,126,0.15)]"
                  : "border border-border bg-background"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="font-inter text-xs font-medium px-4 py-1.5 rounded-full bg-accent text-white tracking-wide whitespace-nowrap">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan name */}
              <div className="mb-6">
                <h3 className="font-playfair text-xl text-text-primary mb-2">{plan.name}</h3>
                <p className="font-inter text-sm text-text-secondary leading-relaxed">
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-end gap-1">
                  <span className="font-playfair text-5xl font-bold text-text-primary">
                    {plan.price}
                  </span>
                  <span className="font-inter text-text-secondary mb-2">{plan.currency}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckSmall />
                    <span className="font-inter text-sm text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`font-inter text-sm font-medium px-6 py-3.5 rounded-full text-center transition-all duration-300 ${
                  plan.featured
                    ? "bg-accent text-white hover:bg-accent/90"
                    : "border border-border text-text-primary hover:border-accent hover:text-accent"
                }`}
              >
                Commencer
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
