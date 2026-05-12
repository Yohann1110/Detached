"use client";

import CoursePage, { CourseData } from "@/components/CoursePage";

const HeroDecoration = () => (
  <svg viewBox="0 0 300 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <circle cx="150" cy="210" r="140" stroke="#7C9B7E" strokeWidth="1.5" fill="none" opacity="0.3" />
    <circle cx="150" cy="210" r="100" stroke="#7C9B7E" strokeWidth="1" fill="none" opacity="0.2" />
    <circle cx="150" cy="210" r="60" stroke="#7C9B7E" strokeWidth="0.8" fill="none" opacity="0.15" />
    <path d="M150 70 C150 70 100 130 100 210 C100 260 124 290 150 290 C176 290 200 260 200 210 C200 130 150 70 150 70Z" stroke="#7C9B7E" strokeWidth="1.2" fill="none" opacity="0.4" />
    <circle cx="150" cy="250" r="20" stroke="#7C9B7E" strokeWidth="1" fill="none" opacity="0.35" />
    <circle cx="150" cy="170" r="20" stroke="#C4956A" strokeWidth="0.8" fill="none" opacity="0.3" />
    <line x1="10" y1="210" x2="290" y2="210" stroke="#7C9B7E" strokeWidth="0.5" opacity="0.15" />
    <line x1="150" y1="70" x2="150" y2="350" stroke="#7C9B7E" strokeWidth="0.5" opacity="0.15" />
    <circle cx="150" cy="210" r="5" fill="#7C9B7E" opacity="0.35" />
  </svg>
);

const BenefitIcon1 = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <path d="M20 6 C20 6 6 14 6 26 C6 33.2 12.3 38 20 38 C27.7 38 34 33.2 34 26 C34 14 20 6 20 6Z" stroke="#7C9B7E" strokeWidth="1.5" fill="none" />
    <path d="M12 24 Q16 30 20 24 Q24 18 28 24" stroke="#7C9B7E" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    <path d="M14 18 Q17 22 20 18 Q23 14 26 18" stroke="#7C9B7E" strokeWidth="0.9" fill="none" strokeLinecap="round" opacity="0.6" />
  </svg>
);

const BenefitIcon2 = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <path d="M32 20 C32 28.8 26.6 36 20 36 C13.4 36 8 28.8 8 20 C8 12 14 6 20 6 C20 6 20 14 20 20 C20 26 24 30 28 26" stroke="#7C9B7E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <circle cx="28" cy="14" r="3" stroke="#C4956A" strokeWidth="1" />
    <circle cx="34" cy="20" r="1.5" fill="#C4956A" opacity="0.5" />
  </svg>
);

const BenefitIcon3 = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <circle cx="20" cy="20" r="14" stroke="#7C9B7E" strokeWidth="1.5" />
    <circle cx="20" cy="20" r="8" stroke="#7C9B7E" strokeWidth="1" opacity="0.5" />
    <circle cx="20" cy="20" r="3" fill="#7C9B7E" opacity="0.4" />
    <path d="M20 6 L20 10" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M20 30 L20 34" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M6 20 L10 20" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M30 20 L34 20" stroke="#7C9B7E" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const data: CourseData = {
  eyebrow: "Cours · Yin Yoga",
  title: "La profondeur\ndu silence.",
  subtitle:
    "Des postures tenues longtemps, en profondeur. Un yoga qui travaille les tissus conjonctifs — et libère bien plus que le corps.",
  level: "Tous niveaux",
  duration: "75 min",
  frequency: "3 cours / semaine",
  equipment: "Tapis + coussins",
  quote: "Ce que vous ne pouvez pas relâcher vous tient prisonnier.",
  description: [
    "Le Yin yoga s'attaque à ce que le yoga actif ne peut pas atteindre : les fascias, les ligaments, les articulations profondes. En maintenant les postures entre 3 et 7 minutes, on accède à des couches de tension que le mouvement ordinaire ne libère jamais.",
    "C'est une pratique méditative autant que physique. Le vrai travail commence quand l'inconfort s'installe — et qu'on choisit de rester, d'observer, de ne pas fuir. C'est là que le lâcher prise devient réel.",
  ],
  benefits: [
    {
      icon: <BenefitIcon1 />,
      title: "Flexibilité profonde",
      text: "En ciblant les fascias et les ligaments, le Yin obtient des gains de mobilité durables là où les étirements classiques restent superficiels.",
    },
    {
      icon: <BenefitIcon2 />,
      title: "Lâcher prise réel",
      text: "Tenir une posture longtemps, c'est apprendre à être avec l'inconfort sans le fuir. Une compétence qui se transfère dans la vie entière.",
    },
    {
      icon: <BenefitIcon3 />,
      title: "Récupération & sérénité",
      text: "Le système nerveux parasympathique s'active. Stress, tension chronique, insomnies — le Yin s'attaque aux causes profondes.",
    },
  ],
  sessionSteps: [
    {
      duration: "5 min",
      label: "Arrivée & intention",
      desc: "On s'installe au sol, on ferme les yeux. Quelques respirations pour quitter le dehors et entrer vraiment dans la séance.",
    },
    {
      duration: "55 min",
      label: "Séquence de postures Yin",
      desc: "4 à 6 postures tenues 3 à 7 minutes chacune. Papillon, limace, sphinx, dragon... Entre chaque posture, un temps de repos actif.",
    },
    {
      duration: "5 min",
      label: "Temps de rebond",
      desc: "Après chaque posture longue, le corps a besoin de se réorganiser. Ces courts instants d'immobilité sont aussi importants que la posture elle-même.",
    },
    {
      duration: "10 min",
      label: "Yoga nidra & savasana",
      desc: "Une relaxation guidée profonde clôture la séance. Entre veille et sommeil, le corps et l'esprit s'installent dans un état de régénération complète.",
    },
  ],
  sophieNote:
    "Le Yin m'a appris la patience. Dans notre culture de l'immédiateté, rester immobile dans l'inconfort est un acte radical. Mais c'est aussi là que les vraies transformations arrivent — silencieusement, profondément.",
  heroDecoration: <HeroDecoration />,
};

export default function YinPage() {
  return <CoursePage data={data} />;
}
