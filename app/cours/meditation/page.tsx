"use client";

import CoursePage, { CourseData } from "@/components/CoursePage";

const HeroDecoration = () => (
  <svg viewBox="0 0 300 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path d="M150 60 C150 60 80 130 80 210 C80 270 112 310 150 310 C188 310 220 270 220 210 C220 130 150 60 150 60Z" stroke="#7C9B7E" strokeWidth="1.5" fill="none" opacity="0.35" />
    <path d="M150 80 Q160 100 160 130 Q160 160 150 175 Q140 160 140 130 Q140 100 150 80Z" stroke="#C4956A" strokeWidth="1" fill="none" opacity="0.4" />
    <path d="M150 310 L150 380" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
    <path d="M120 360 Q135 350 150 380 Q165 350 180 360" stroke="#7C9B7E" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.25" />
    <path d="M100 350 Q125 335 150 380 Q175 335 200 350" stroke="#7C9B7E" strokeWidth="0.8" fill="none" strokeLinecap="round" opacity="0.18" />
    <circle cx="150" cy="210" r="50" stroke="#7C9B7E" strokeWidth="0.8" fill="none" opacity="0.2" strokeDasharray="4 6" />
    <circle cx="150" cy="210" r="80" stroke="#7C9B7E" strokeWidth="0.5" fill="none" opacity="0.12" strokeDasharray="3 8" />
    <circle cx="150" cy="210" r="5" fill="#7C9B7E" opacity="0.3" />
    <circle cx="150" cy="210" r="14" stroke="#7C9B7E" strokeWidth="1" fill="none" opacity="0.2" />
    <path d="M110 175 Q130 160 150 165 Q170 160 190 175" stroke="#C4956A" strokeWidth="0.8" fill="none" opacity="0.3" strokeLinecap="round" />
    <path d="M95 195 Q122 180 150 185 Q178 180 205 195" stroke="#7C9B7E" strokeWidth="0.7" fill="none" opacity="0.2" strokeLinecap="round" />
  </svg>
);

const BenefitIcon1 = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <path d="M20 8 L20 16" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M20 24 L20 32" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    <path d="M8 14 Q14 8 20 12 Q26 8 32 14" stroke="#7C9B7E" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    <path d="M8 22 Q14 16 20 20 Q26 16 32 22" stroke="#7C9B7E" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.6" />
    <path d="M8 30 Q14 24 20 28 Q26 24 32 30" stroke="#7C9B7E" strokeWidth="0.8" fill="none" strokeLinecap="round" opacity="0.35" />
  </svg>
);

const BenefitIcon2 = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <circle cx="20" cy="20" r="12" stroke="#7C9B7E" strokeWidth="1.5" />
    <path d="M20 8 Q26 14 26 20 Q26 26 20 32" stroke="#C4956A" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.6" />
    <path d="M20 8 Q14 14 14 20 Q14 26 20 32" stroke="#7C9B7E" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.4" />
    <circle cx="20" cy="20" r="3" stroke="#7C9B7E" strokeWidth="1" opacity="0.5" />
  </svg>
);

const BenefitIcon3 = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <path d="M20 34 C20 34 6 28 6 16 C6 10 12.3 6 20 6 C27.7 6 34 10 34 16 C34 28 20 34 20 34Z" stroke="#7C9B7E" strokeWidth="1.5" fill="none" />
    <line x1="20" y1="34" x2="20" y2="38" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M14 18 Q17 14 20 18 Q23 22 26 18" stroke="#7C9B7E" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    <circle cx="28" cy="10" r="1.5" fill="#C4956A" opacity="0.6" />
  </svg>
);

const data: CourseData = {
  eyebrow: "Cours · Méditation & Pranayama",
  title: "L'esprit,\nd'abord.",
  subtitle:
    "Techniques de respiration et de méditation guidée. Un cours dédié au silence intérieur — pour l'esprit autant que pour le corps.",
  level: "Tous niveaux",
  duration: "45 min",
  frequency: "5 cours / semaine",
  equipment: "Coussin fourni",
  quote: "L'esprit qui se pose est déjà guéri.",
  description: [
    "Le pranayama — la science de la respiration — est l'un des piliers les plus anciens du yoga. En maîtrisant le souffle, on agit directement sur le système nerveux, l'énergie vitale, la clarté mentale. Ce n'est pas de la relaxation. C'est un entraînement.",
    "La méditation guidée complète la pratique. Pas de vide mental forcé, pas de performance — juste une présence progressive à ce qui est là. Ces 45 minutes changent la qualité du reste de la journée.",
  ],
  benefits: [
    {
      icon: <BenefitIcon1 />,
      title: "Clarté mentale",
      text: "Les techniques de respiration régulent l'activité du système nerveux. Les pensées ralentissent, la concentration s'améliore, les décisions deviennent plus claires.",
    },
    {
      icon: <BenefitIcon2 />,
      title: "Gestion du stress",
      text: "Le pranayama active le système parasympathique en quelques minutes. C'est l'outil le plus efficace et le plus accessible pour sortir du mode survie.",
    },
    {
      icon: <BenefitIcon3 />,
      title: "Paix intérieure",
      text: "La méditation régulière développe une qualité de présence qui dépasse la séance. On porte cette sérénité avec soi dans la vie quotidienne.",
    },
  ],
  sessionSteps: [
    {
      duration: "5 min",
      label: "Installation & corps scan",
      desc: "On s'assoit, on ferme les yeux. Un balayage corporel lent pour déposer les tensions et arriver vraiment dans le moment présent.",
    },
    {
      duration: "15 min",
      label: "Pranayama",
      desc: "Une ou deux techniques selon la séance : Nadi Shodhana (alternate nostril), Kapalabhati (nettoyage), Bhramari (souffle de l'abeille). Chacune a des effets précis.",
    },
    {
      duration: "20 min",
      label: "Méditation guidée",
      desc: "Meditation de pleine conscience, visualisation ou Yoga Nidra. Sophie guide avec des mots simples, sans dogme. L'objectif : observer sans juger.",
    },
    {
      duration: "5 min",
      label: "Retour & intégration",
      desc: "On reprend doucement contact avec la pièce, le corps, la journée. Un moment pour noter ce qui a émergé, si on le souhaite.",
    },
  ],
  sophieNote:
    "La méditation est la pratique qui a le plus changé ma vie — pas le yoga physique. Quand j'ai appris à observer mes pensées sans m'y identifier, tout a changé. C'est ce que j'essaie de transmettre dans chaque séance.",
  heroDecoration: <HeroDecoration />,
};

export default function MeditationPage() {
  return <CoursePage data={data} />;
}
