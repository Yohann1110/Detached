"use client";

import CoursePage, { CourseData } from "@/components/CoursePage";

const HeroDecoration = () => (
  <svg viewBox="0 0 300 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path d="M150 400 C150 400 30 300 30 170 C30 85 90 22 150 22 C210 22 270 85 270 170 C270 300 150 400 150 400Z" stroke="#7C9B7E" strokeWidth="1.5" fill="none" opacity="0.5" />
    <path d="M150 400 C150 400 60 315 60 190 C60 110 100 50 150 50 C200 50 240 110 240 190 C240 315 150 400 150 400Z" stroke="#7C9B7E" strokeWidth="1" fill="none" opacity="0.3" />
    <line x1="150" y1="400" x2="150" y2="22" stroke="#7C9B7E" strokeWidth="1" opacity="0.3" />
    <path d="M150 210 Q110 170 85 130" stroke="#7C9B7E" strokeWidth="0.8" fill="none" opacity="0.4" />
    <path d="M150 210 Q190 170 215 130" stroke="#7C9B7E" strokeWidth="0.8" fill="none" opacity="0.4" />
    <path d="M150 270 Q120 240 100 210" stroke="#7C9B7E" strokeWidth="0.8" fill="none" opacity="0.35" />
    <path d="M150 270 Q180 240 200 210" stroke="#7C9B7E" strokeWidth="0.8" fill="none" opacity="0.35" />
    <path d="M150 330 Q130 310 115 285" stroke="#7C9B7E" strokeWidth="0.7" fill="none" opacity="0.25" />
    <path d="M150 330 Q170 310 185 285" stroke="#7C9B7E" strokeWidth="0.7" fill="none" opacity="0.25" />
    <circle cx="85" cy="128" r="3" fill="#7C9B7E" opacity="0.4" />
    <circle cx="215" cy="128" r="3" fill="#7C9B7E" opacity="0.4" />
    <circle cx="100" cy="208" r="2.5" fill="#C4956A" opacity="0.5" />
    <circle cx="200" cy="208" r="2.5" fill="#C4956A" opacity="0.5" />
  </svg>
);

const BenefitIcon1 = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <path d="M20 4 L20 36" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 14 L20 20 L32 14" stroke="#7C9B7E" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 20 L20 26 L32 20" stroke="#7C9B7E" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
  </svg>
);

const BenefitIcon2 = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <circle cx="20" cy="20" r="16" stroke="#7C9B7E" strokeWidth="1.5" />
    <path d="M14 20 Q17 15 20 20 Q23 25 26 20" stroke="#7C9B7E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <circle cx="20" cy="20" r="3" stroke="#7C9B7E" strokeWidth="1" />
  </svg>
);

const BenefitIcon3 = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <path d="M20 6 C20 6 8 16 8 26 C8 32 13.4 37 20 37 C26.6 37 32 32 32 26 C32 16 20 6 20 6Z" stroke="#7C9B7E" strokeWidth="1.5" fill="none" />
    <path d="M14 24 Q17 28 20 24 Q23 20 26 24" stroke="#7C9B7E" strokeWidth="1.2" fill="none" strokeLinecap="round" />
  </svg>
);

const data: CourseData = {
  eyebrow: "Cours · Hatha Yoga",
  title: "La fondation\nde tout.",
  subtitle:
    "Des postures lentes, conscientes, tenues. La pratique mère du yoga moderne — celle qui construit tout le reste.",
  level: "Tous niveaux",
  duration: "75 min",
  frequency: "4 cours / semaine",
  equipment: "Tapis fourni",
  quote: "La lenteur est une forme de courage.",
  description: [
    "Le Hatha yoga est la discipline de base de toutes les formes de yoga physique. Il réunit postures (asanas), contrôle du souffle (pranayama) et conscience intérieure dans une pratique structurée, calme et profondément efficace.",
    "Contrairement aux idées reçues, Hatha ne signifie pas facile. C'est une pratique qui demande de l'attention, de la précision, et une vraie présence. À chaque séance, vous construisez quelque chose — force, souplesse, équilibre intérieur.",
  ],
  benefits: [
    {
      icon: <BenefitIcon1 />,
      title: "Force & souplesse",
      text: "Les postures tenues en conscience développent à la fois la tonicité musculaire et la mobilité articulaire, en douceur et sur la durée.",
    },
    {
      icon: <BenefitIcon2 />,
      title: "Conscience corporelle",
      text: "Apprendre à habiter son corps, sentir les alignements, respecter ses limites. Le Hatha est une école de l'écoute.",
    },
    {
      icon: <BenefitIcon3 />,
      title: "Équilibre mental",
      text: "La régularité de la pratique agit directement sur le système nerveux. Moins de stress, plus de clarté, une meilleure qualité de sommeil.",
    },
  ],
  sessionSteps: [
    {
      duration: "8 min",
      label: "Pranayama d'ouverture",
      desc: "Respiration consciente pour entrer dans le corps. On laisse le mental ralentir, on pose les fondations de la séance.",
    },
    {
      duration: "12 min",
      label: "Échauffement progressif",
      desc: "Mobilisation douce des articulations, réveil de la colonne, étirements dynamiques. On prépare le corps sans brutalité.",
    },
    {
      duration: "20 min",
      label: "Postures debout",
      desc: "Séquence de postures fondamentales en station debout. Équilibre, ancrage, ouverture des hanches et de la ceinture scapulaire.",
    },
    {
      duration: "22 min",
      label: "Postures au sol",
      desc: "Flexions avant, torsions, postures inversées. On approfondit le travail et on relâche les zones de tension accumulées.",
    },
    {
      duration: "13 min",
      label: "Savasana",
      desc: "La posture la plus importante. Allongé, immobile, on laisse le corps intégrer tout ce qui a été pratiqué. Silence absolu.",
    },
  ],
  sophieNote:
    "Le Hatha est ma pratique de cœur. C'est là que tout a commencé pour moi, et c'est là que je reviens quand j'ai besoin de retrouver l'essentiel. Dans chaque posture, je cherche à vous donner les outils pour mieux vous habiter.",
  heroDecoration: <HeroDecoration />,
};

export default function HathaPage() {
  return <CoursePage data={data} />;
}
