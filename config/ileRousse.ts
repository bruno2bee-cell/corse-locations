// ============================================================================
// CONTENU DE LA PAGE « GUIDE DE L'ÎLE-ROUSSE » (/corse/ile-rousse)
// Modifie librement les textes ci-dessous, comme pour config/region.ts.
// ============================================================================

import type { TownGuide } from "@/config/guides";

const sections: TownGuide["sections"] = [
  {
    slug: "histoire",
    title: "Histoire et identité",
    paragraphs: [
      "Contrairement à la plupart des villes corses d'origine génoise, L'Île-Rousse a été fondée de toutes pièces en 1758 par Pascal Paoli, le « Babbu di a Patria » (Père de la Patrie). Il voulait créer un port libre de l'emprise génoise, capable de rivaliser avec Calvi. Le plan en damier de la vieille ville, aux ruelles rectilignes, témoigne de cette vision urbanistique rare en Corse.",
      "Son nom, Isola Rossa, vient des îlots de porphyre rouge qui ferment la baie, en particulier l'île de la Pietra. Ces roches prennent des teintes ocre-rouge spectaculaires au coucher du soleil. Le site était déjà habité dans l'Antiquité, sous le nom d'Agilla puis de Rubico Rocega à l'époque romaine.",
    ],
  },
  {
    slug: "vieille-ville",
    title: "La vieille ville et ses sites emblématiques",
    paragraphs: ["Le centre se parcourt facilement à pied."],
    items: [
      {
        name: "Place Paoli",
        text: "Le cœur battant de la cité, ombragé de platanes centenaires : buste de Pascal Paoli, terrasses de cafés, joueurs de pétanque et ambiance animée.",
      },
      {
        name: "Marché couvert",
        text: "Bel édifice du XIXe siècle classé monument historique, reconnaissable à ses 21 colonnes de style antique. Ouvert le matin, il regorge de produits locaux : charcuterie, fromages de brebis, miel, huile d'olive, fruits et légumes.",
      },
      {
        name: "Église de l'Immaculée-Conception",
        text: "Proche de la place Paoli, avec de beaux vitraux.",
      },
      {
        name: "Ruelles du centre ancien",
        text: "Rues Notre-Dame, Napoléon, Pascal-Paoli… bordées de demeures aux volets colorés et de boutiques.",
      },
      {
        name: "Tour génoise et port",
        text: "La tour génoise du Scalu, près de la mairie, et le port de pêche et de plaisance.",
      },
    ],
  },
  {
    slug: "pietra",
    title: "La presqu'île de la Pietra",
    image: "/images/corse/ile-rousse-phare-tramonto.jpg",
    paragraphs: [
      "Accessible à pied par une digue en 15 à 20 minutes depuis le centre, la presqu'île de la Pietra est l'image la plus emblématique de la ville. On y trouve une tour génoise, le phare blanc du XIXe siècle et un panorama à 360° sur la mer, la ville et les montagnes de Balagne.",
      "C'est le spot incontournable pour le coucher de soleil : les roches rouges s'embrasent tandis que la mer vire au cuivre. Des travaux d'aménagement ont parfois limité l'accès : renseignez-vous sur place.",
    ],
  },
  {
    slug: "plages",
    title: "Les plages de L'Île-Rousse",
    image: "/images/corse/ile-rousse-plage-nuit.jpg",
    paragraphs: [
      "L'un des grands atouts de L'Île-Rousse est de pouvoir se baigner sans quitter la ville.",
    ],
    items: [
      {
        name: "Plage de la Marinella (ou Napoléon)",
        text: "En plein centre, bordée par la promenade A Marinella. Sable blanc, eau turquoise peu profonde : idéale pour les familles.",
      },
      {
        name: "Plage de Caruchetu",
        text: "Dans son prolongement vers le nord, plus calme.",
      },
      {
        name: "Plage de Bodri (ou Botre)",
        text: "À quelques kilomètres à l'ouest, des eaux translucides de carte postale, accessibles en train ou en voiture puis une courte marche.",
      },
      {
        name: "Plage de Ghjunchitu (ou Junquidou)",
        text: "Et d'autres criques à découvrir le long de la côte.",
      },
    ],
  },
  {
    slug: "activites",
    title: "Activités et environs",
    paragraphs: [
      "Plus loin, on rejoint facilement les plages d'Algajola et d'Aregno, ou en bateau les plages sauvages du désert des Agriates (Saleccia, Lotu).",
      "L'Île-Rousse est aussi une base idéale pour découvrir la Balagne et ses villages perchés : Sant'Antonino, l'un des plus beaux et des plus anciens, Pigna et ses artisans, Corbara, Speloncato, Montemaggiore… entre oliviers, maquis parfumé et points de vue exceptionnels. Calvi et sa citadelle sont à moins d'une heure.",
    ],
    items: [
      {
        name: "Le train des plages (U Trinichellu)",
        text: "Le petit train côtier relie L'Île-Rousse à Calvi en 40 à 45 minutes environ, avec plusieurs arrêts devant les plages : un moyen de transport pratique et une balade panoramique.",
      },
      {
        name: "Activités nautiques",
        text: "Paddle, kayak, jet-ski, plongée et snorkeling.",
      },
      {
        name: "VTT électrique et Segway",
        text: "Pour explorer la ville et l'arrière-pays sans effort.",
      },
      {
        name: "Randonnées",
        text: "Sentiers côtiers et de crête pour des balades avec vue.",
      },
      {
        name: "Excursions en bateau",
        text: "Vers le désert des Agriates, ou plus loin vers Scandola et les calanques de Piana.",
      },
    ],
  },
  {
    slug: "gastronomie",
    title: "Gastronomie et ambiance",
    paragraphs: [
      "La Balagne est souvent appelée le « jardin de la Corse ». Au marché et dans les restaurants : charcuterie (coppa, lonzu, figatellu), fromages (brocciu), miel, huile d'olive AOP, canistrelli, fiadone, fruits de mer, vins de Balagne ou de Patrimonio.",
      "Les terrasses sont nombreuses en centre-ville, le long de la plage ou avec vue. L'ambiance est chic et détendue, avec une vie nocturne agréable en été sans être excessive.",
    ],
  },
  {
    slug: "conseils",
    title: "Conseils pratiques",
    paragraphs: [],
    items: [
      {
        name: "Meilleure période",
        text: "Mai-juin et septembre, pour un climat doux et moins de monde. Juillet et août sont très animés. L'hiver reste agréable grâce à un microclimat doux.",
      },
      {
        name: "Accès",
        text: "Aéroport de Calvi-Sainte-Catherine à environ 25 km, ferries directement au port de L'Île-Rousse, train ou route. La ville se visite très bien sans voiture.",
      },
      {
        name: "Ambiance",
        text: "Familiale le jour, plus élégante le soir : idéale pour un séjour alliant plage, culture et découverte de l'intérieur.",
      },
    ],
  },
];

export const ileRousseGuide: TownGuide = {
  name: "L'Île-Rousse",
  subtitle: "Lisula, joyau de la Balagne en Haute-Corse",
  heroImage: "/images/corse/ile-rousse-phare-tramonto.jpg",
  heroPosition: "65% 50%",
  coordinates: { lat: 42.6355, lng: 8.9374 },
  intro: [
    "L'Île-Rousse (Lisula en corse) est une charmante station balnéaire de la côte nord-ouest de la Corse, à environ 25 km de Calvi et 68 km de Bastia. Petite cité d'environ 3 000 à 3 200 habitants sur seulement 2,5 km², elle offre une atmosphère élégante et détendue, entre douceur de vivre méditerranéenne et authenticité corse. Elle est labellisée « Petite Cité de Caractère ».",
  ],
  sections,
  conclusion:
    "L'Île-Rousse séduit par son équilibre unique : une plage de sable fin en plein cœur de ville, un patrimoine lié à Pascal Paoli, des couchers de soleil inoubliables sur les roches rouges et un accès facile à toute la beauté de la Balagne.",
  stayTitle: "Où séjourner à L'Île-Rousse",
  stays: [
    {
      locationSlug: "isula-rossa-bellavista",
      note: "Le centre-ville, la plage et le port sont à 10 minutes à pied.",
      cta: "Découvrir l'appartement avec jacuzzi à L'Île-Rousse",
    },
  ],
};
