"use client";

import CoursePage, { CourseData } from "@/components/CoursePage";

const HeroDecoration = () => (
  <svg viewBox="0 0 300 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path d="M20 210 Q75 120 150 80 Q225 40 280 210 Q225 380 150 350 Q75 320 20 210Z" stroke="#7C9B7E" strokeWidth="1.5" fill="none" opacity="0.4" />
    <path d="M40 210 Q90 135 150 105 Q210 75 260 210 Q210 345 150 325 Q90 305 40 210Z" stroke="#7C9B7E" strokeWidth="1" fill="none" opacity="0.25" />
    <path d="M50 160 Q100 100 180 120 Q240 135 270 190" stroke="#7C9B7E" strokeWidth="0.8" fill="none" opacity="0.35" strokeLinecap="round" />
    <path d="M50 260 Q100 310 180 300 Q240 290 270 245" stroke="#7C9B7E" strokeWidth="0.8" fill="none" opacity="0.35" strokeLinecap="round" />
    <path d="M70 190 Q120 130 190 150 Q245 165 265 205" stroke="#C4956A" strokeWidth="0.7" fill="none" opacity="0.3" strokeLinecap="round" />
    <circle cx="150" cy="210" r="4" fill="#7C9B7E" opacity="0.4" />
    <circle cx="150" cy="210" r="12" stroke="#7C9B7E" strokeWidth="0.8" opacity="0.2" />
    <circle cx="150" cy="210" r="24" stroke="#7C9B7E" strokeWidth="0.5" opacity="0.12" />
    <circle cx="90" cy="130" r="3" fill="#C4956A" opacity="0.45" />
    <circle cx="210" cy="130" r="2.5" fill="#C4956A" opacity="0.45" />
    <circle cx="70" cy="270" r="2" fill="#7C9B7E" opacity="0.35" />
    <circle cx="230" cy="280" r="2" fill="#7C9B7E" opacity="0.35" />
  </svg>
);

const BenefitIcon1 = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <path d="M8 28 Q14 12 20 16 Q26 20 32 8" stroke="#7C9B7E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M28 8 L32 8 L32 12" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 34 Q14 18 20 22 Q26 26 32 14" stroke="#7C9B7E" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.5" />
  </svg>
);

const BenefitIcon2 = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <path d="M8 20 Q14 8 20 12 Q26 16 32 8" stroke="#7C9B7E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M8 28 Q14 16 20 20 Q26 24 32 16" stroke="#7C9B7E" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.7" />
    <path d="M8 34 Q14 22 20 26 Q26 30 32 22" stroke="#7C9B7E" strokeWidth="0.9" fill="none" strokeLinecap="round" opacity="0.4" />
  </svg>
);

const BenefitIcon3 = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <circle cx="20" cy="14" r="7" stroke="#7C9B7E" strokeWidth="1.5" />
    <path d="M13 24 C13 24 10 36 20 36 C30 36 27 24 27 24" stroke="#7C9B7E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M8 28 C8 28 4 36 20 36 C36 36 32 28 32 28" stroke="#C4956A" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.5" />
  </svg>
);

const data: CourseData = {
  eyebrow: "Cours · Vinyasa Flow",
  title: "Le souffle\ncomme guide.",
  subtitle:
    "Chaque mouvement naît d'une respiration. Un enchaînement fluide, dynamique, libérateur — le yoga qui vous remet en mouvement.",
  level: "Intermédiaire",
  duration: "60 min",
  frequency: "3 cours / semaine",
  equipment: "Tapis fourni",
  quote: "Bouger avec intention. Respirer avec conscience.",
  description: [
    "Vinyasa signifie littéralement « placer de façon particulière ». Chaque transition entre les postures est aussi importante que la posture elle-même. Le souffle est le fil conducteur — il orchestre chaque mouvement, chaque changement de posture.",
    "La pratique est énergisante sans être épuisante. Elle développe la coordination, la fluidité du corps et la concentration mentale. Idéale pour ceux qui cherchent une pratique plus dynamique, sans pour autant renoncer à la profondeur.",
  ],
  benefits: [
    {
      icon: <BenefitIcon1 />,
      title: "Énergie & vitalité",
      text: "L'enchaînement continu active la circulation, élève doucement le rythme cardiaque et libère une énergie saine et durable.",
    },
    {
      icon: <BenefitIcon2 />,
      title: "Fluidité du corps",
      text: "Les transitions travaillent les zones de connexion — hanches, épaules, colonne. Le corps gagne en aisance et en légèreté.",
    },
    {
      icon: <BenefitIcon3 />,
      title: "Mental clair",
      text: "La synchronisation souffle-mouvement exige une pleine présence. Impossible de penser à autre chose. C'est une méditation active.",
    },
  ],
  sessionSteps: [
    {
      duration: "7 min",
      label: "Centration & souffle",
      desc: "Installation dans le corps, focus sur le souffle Ujjayi. On pose l'intention de la séance avant de bouger.",
    },
    {
      duration: "10 min",
      label: "Échauffement dynamique",
      desc: "Salutations au soleil progressives pour éveiller le corps, synchroniser le mouvement avec la respiration.",
    },
    {
      duration: "30 min",
      label: "Flow principal",
      desc: "Séquence d'enchaînements liés. Postures debout, équilibres, ouvertures de hanches. Le mouvement ne s'arrête jamais.",
    },
    {
      duration: "8 min",
      label: "Descente & contre-postures",
      desc: "On ralentit progressivement. Étirements profonds pour contrebalancer l'effort, retour au calme du système nerveux.",
    },
    {
      duration: "5 min",
      label: "Savasana",
      desc: "Repos complet. Après le mouvement, l'immobilité a une autre saveur. Le corps intègre, l'esprit se pose.",
    },
  ],
  sophieNote:
    "Le Vinyasa m'a appris que le yoga n'est pas une série de postures isolées — c'est un dialogue constant entre corps et souffle. Chaque séance est différente, chaque flux raconte quelque chose. J'aime cette liberté.",
  heroDecoration: <HeroDecoration />,
};

export default function VinyasaPage() {
  return <CoursePage data={data} />;
}
