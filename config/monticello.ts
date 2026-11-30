// ============================================================================
// CONTENU DE LA PAGE « GUIDE DE MONTICELLO » (/corse/monticello)
// Modifie librement les textes ci-dessous, comme pour config/region.ts.
// ============================================================================

import type { TownGuide } from "@/config/guides";

const sections: TownGuide["sections"] = [
  {
    slug: "ambiance",
    title: "Ambiance et identité",
    paragraphs: [
      "Monticello incarne la douceur de vivre balanine : ruelles pavées, maisons en pierre aux volets colorés, passages voûtés, place ombragée et oliveraies centenaires. Il est souvent décrit comme un « petit paradis » ou un « nid d'aigle » surplombant la mer d'un bleu azur.",
      "Pascal Paoli y a séjourné, notamment au Palazzu, demeure de la famille Fabiani Malaspina, entre 1790 et 1796. Le village attire aussi des personnalités : Jacques Dutronc y a trouvé un refuge de longue date, grâce à Françoise Hardy dans les années 1960, et les cendres de Michel Rocard reposent dans le cimetière communal.",
      "L'ambiance est conviviale et familiale, avec une vie villageoise animée surtout en été, tout en restant plus calme et résidentielle que L'Île-Rousse.",
    ],
  },
  {
    slug: "patrimoine",
    title: "Patrimoine à découvrir",
    paragraphs: ["Le cœur historique se découvre en flânant."],
    items: [
      {
        name: "Église San Sebastianu",
        text: "L'église paroissiale du début du XVIIe siècle, au centre du village, avec un clocher à trois cloches et un tableau classé du Martyre de saint Sébastien (1710).",
      },
      {
        name: "Église Saint-François-Xavier (San Francescu)",
        text: "Sur les hauteurs, de style baroque (XVIIe-XVIIIe siècles). Sa chapelle et sa coupole sont classées monuments historiques. C'est ici que se célèbre la fête de la Saint-Roch.",
      },
      {
        name: "Chapelle de confrérie San Carlo Borromée (A Casazza)",
        text: "Fin du XVIIe siècle, au cœur du village, avec un orgue italo-corse de 1733 et un beau décor.",
      },
      {
        name: "Église San Quilico",
        text: "Ses ruines se trouvent dans le cimetière, parmi divers vestiges.",
      },
      {
        name: "Tour de Saleccia",
        text: "Tour génoise de 1570, aujourd'hui en ruines, à la pointe de Saleccia : un témoin de la défense contre les raids barbaresques.",
      },
    ],
  },
  {
    slug: "nature",
    title: "Nature et sites incontournables",
    paragraphs: [],
    items: [
      {
        name: "Parc de Saleccia",
        text: "Un véritable joyau : jardin paysager de 7 hectares en bord de mer, classé « Jardin remarquable », à quelques kilomètres. Circuit botanique sur la flore du maquis corse et des plantes méditerranéennes (Afrique du Sud, Australie, Californie…), aires de jeux, observatoire à oiseaux et ruche pédagogique. Idéal en famille, avec des animations régulières : ateliers, yoga, concerts.",
      },
      {
        name: "Criques de Saleccia et Cala d'Olivu",
        text: "De petites baies plus sauvages, accessibles depuis le territoire de la commune.",
      },
      {
        name: "Sentiers de randonnée",
        text: "Ils relient le village à la mer ou aux collines, avec des vues sur la vallée du Reginu et le golfe.",
      },
    ],
  },
  {
    slug: "plages",
    title: "Les plages autour de Monticello",
    paragraphs: [
      "Le village perché n'a pas de grande plage en son centre, mais c'est une excellente base pour rejoindre les plus belles plages de Balagne, à 5 à 15 minutes.",
    ],
    items: [
      { name: "Bodri", text: "Sable blanc, eaux turquoise : une plage très photogénique." },
      { name: "Ghjunchitu" },
      {
        name: "Plages de L'Île-Rousse",
        text: "La Marinella (ou plage Napoléon), en plein centre-ville.",
      },
      {
        name: "Ostriconi",
        text: "Plus loin, une plage sauvage à l'entrée du désert des Agriates.",
      },
    ],
  },
  {
    slug: "activites",
    title: "Activités et loisirs",
    paragraphs: [
      "Le village dispose d'un complexe sportif complet : piscine, tennis, mini-golf, football, centre équestre (balades à cheval et à poney), stand de tir, courts de padel…",
      "Randonnée, VTT et équitation sont au programme, avec un accès facile aux activités nautiques de L'Île-Rousse.",
    ],
    items: [
      {
        name: "Fête de la Saint-Roch (San Roccu), le 16 août",
        text: "Messe, procession et dégustation collective de la soupe de pois chiches : un moment très convivial.",
      },
    ],
  },
  {
    slug: "environs",
    title: "Les environs : une base idéale",
    paragraphs: ["Monticello est un parfait point de départ pour découvrir la Balagne."],
    items: [
      { name: "L'Île-Rousse", text: "Son marché, sa plage et la presqu'île de la Pietra." },
      {
        name: "Les villages perchés de Balagne",
        text: "Sant'Antonino (classé parmi les Plus Beaux Villages de France), Pigna (artisans et musique), Corbara, Speloncato…",
      },
      { name: "Calvi et sa citadelle", text: "Par le train des plages ou par la route." },
      {
        name: "Le désert des Agriates",
        text: "Et les plages de Saleccia et du Lotu, en bateau ou en 4x4.",
      },
    ],
  },
  {
    slug: "conseils",
    title: "Gastronomie et conseils pratiques",
    paragraphs: [
      "Produits du terroir : huile d'olive de Balagne, issue d'oliveraies exceptionnelles, charcuterie, fromages, miel, canistrelli. Les restaurants et bars du village proposent une cuisine simple et savoureuse, souvent avec vue.",
    ],
    items: [
      {
        name: "Accès",
        text: "Très facile depuis L'Île-Rousse par une route courte. Aéroport de Calvi à environ 30 km, port et gare de L'Île-Rousse.",
      },
      {
        name: "Meilleure période",
        text: "Le printemps et l'automne pour la quiétude et la lumière ; l'été pour la baignade et l'animation, avec plus de monde.",
      },
    ],
  },
];

export const monticelloGuide: TownGuide = {
  name: "Monticello",
  subtitle: "Monticellu, village perché de Balagne face au golfe de L'Île-Rousse",
  heroImage: "/images/villa-mare/piscine-2.jpg",
  heroPosition: "50% 60%",
  coordinates: { lat: 42.617, lng: 8.955 },
  intro: [
    "Monticello (Monticellu en corse) est un charmant village perché de Balagne, en Haute-Corse, à seulement 3 à 5 km de L'Île-Rousse, soit environ 6 minutes en voiture. Perché à environ 200 mètres d'altitude sur un promontoire dominant le golfe de L'Île-Rousse, il offre des panoramas exceptionnels sur la mer, les îlots rouges de la Pietra et les collines d'oliviers.",
    "Avec une superficie d'environ 10,6 km² et près de 2 000 habitants, c'est un village résidentiel et authentique, à la fois paisible et dynamique, qui combine le charme des ruelles anciennes avec des équipements modernes.",
  ],
  sections,
  conclusion:
    "Monticello séduit par son équilibre unique : l'authenticité d'un village perché méditerranéen, des vues à couper le souffle, la proximité immédiate de la mer et des plages, et une offre d'activités variée sans perdre son caractère résidentiel et paisible. L'endroit idéal pour combiner charme villageois, nature et accès facile aux atouts de la Balagne.",
  stayTitle: "Où séjourner à Monticello",
  stays: [
    {
      locationSlug: "casa-tignoso",
      note: "La plage la plus proche est à 400 mètres de la villa, la supérette et la boulangerie à 250 mètres.",
      cta: "Découvrir la villa avec piscine chauffée à Monticello",
    },
  ],
};
