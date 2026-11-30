// ============================================================================
// CONTENU DE LA PAGE « QUE FAIRE EN BALAGNE ? » (/corse/activites)
// Modifie librement les textes ci-dessous, comme pour config/region.ts.
// `href` (facultatif) transforme le nom en lien vers une autre page du site.
// ============================================================================

import type { TownGuide } from "@/config/guides";

const sections: TownGuide["sections"] = [
  {
    slug: "mer",
    title: "Sports nautiques et excursions en mer",
    image: "/images/corse/plage-3.jpg",
    paragraphs: [
      "Les sports nautiques sont très développés à L'Île-Rousse, Algajola et Calvi.",
    ],
    items: [
      { name: "Paddle, kayak, jet-ski, parachute ascensionnel, planche à voile, kitesurf" },
      {
        name: "Plongée sous-marine",
        text: "Baptêmes et explorations sur les spots autour de L'Île-Rousse et de Calvi, aux fonds riches.",
      },
      {
        name: "Snorkeling",
        text: "Notamment autour de la Pietra ou de la Revellata.",
      },
      {
        name: "Location de bateaux",
        text: "Avec ou sans skipper, pour vos propres excursions en mer.",
      },
      {
        name: "Croisières vers le désert des Agriates",
        text: "Jusqu'aux plages de Saleccia et du Lotu.",
      },
      {
        name: "Réserve de Scandola et calanques de Piana",
        text: "Scandola est classée au patrimoine mondial de l'UNESCO. Départs de Calvi ou de Porto.",
      },
      { name: "Coucher de soleil en bateau" },
    ],
  },
  {
    slug: "sports",
    title: "Sports et loisirs",
    paragraphs: [],
    items: [
      {
        name: "VTT et VTT à assistance électrique",
        text: "Sur des circuits officiels, labellisés Site VTT-FFC.",
      },
      { name: "Segway", text: "Circuits en ville et dans le maquis." },
      {
        name: "Équitation",
        text: "Balades à cheval et à poney, avec des centres à Monticello et alentour.",
      },
      {
        name: "Complexe sportif de Monticello",
        text: "Tennis, mini-golf, padel et piscine.",
        href: "/corse/monticello#activites",
      },
      { name: "Golf du Reginu", text: "Un parcours de 9 trous." },
      {
        name: "Trail et marche nordique",
        text: "Plus de 30 parcours balisés de 4 à 76 km avec la Station de Trail Calvi-Balagne.",
      },
      {
        name: "Quad et 4x4",
        text: "Excursions dans le désert des Agriates, la forêt de Bonifatu, la vallée de l'Asco…",
      },
    ],
  },
  {
    slug: "randonnees",
    title: "Randonnées en Balagne",
    image: "/images/corse/rando-2.jpg",
    paragraphs: [
      "La Balagne est un excellent terrain de randonnée : sentiers muletiers, littoral, villages et forêts. Les niveaux vont de la balade familiale (1 à 2 h) à la randonnée sportive (4 à 6 h et plus).",
      "Des fiches sont disponibles aux offices de tourisme de Calvi et de L'Île-Rousse. Le topo-guide « 30 belles balades » et l'application On Piste sont de bons compagnons.",
    ],
    groups: [
      {
        title: "Autour de L'Île-Rousse et de Monticello",
        items: [
          {
            name: "Promenade de la Pietra et son phare",
            text: "Facile, 1 h à 1 h 30 : panorama et coucher de soleil.",
            href: "/corse/ile-rousse#pietra",
          },
          {
            name: "Sentier du littoral Marinella → Caruchetu → parc de Saleccia",
            text: "Facile à moyen.",
          },
          {
            name: "Boucle de Codole",
            text: "Depuis Monticello, environ 11 km et 3 h 30, facile.",
          },
          { name: "Boucles L'Île-Rousse – Santa-Reparata – Monticello" },
        ],
      },
      {
        title: "Villages perchés et collines",
        items: [
          {
            name: "Boucle Corbara – Pigna – Sant'Antonino",
            text: "Le grand classique, de 6 à 11 km selon les variantes, niveau moyen.",
          },
          {
            name: "Cima di Sant'Angelo",
            text: "Depuis Pigna ou Corbara, environ 6 à 7 km et 3 h, moyen, vue à 360°.",
          },
          { name: "Boucle San Ciprianu", text: "À Corbara, facile." },
          {
            name: "Village abandonné d'Occi",
            text: "Depuis Lumio, 2 à 3 h, moyen : une très belle balade.",
          },
        ],
      },
      {
        title: "Côté Calvi et sud de la Balagne",
        items: [
          {
            name: "Pointe de la Revellata",
            text: "Par le sentier des douaniers, 8 à 10 km et 3 à 4 h, moyen : criques et phare.",
          },
          {
            name: "Croix des Autrichiens",
            text: "Depuis Notre-Dame de la Serra à Calvi, environ 7 km, difficile, panorama exceptionnel.",
          },
          {
            name: "Forêt de Bonifatu",
            text: "Boucles U Pratu, Curbaghju, Santa Lucia, Erbaghjolu-Bonassa… 2 à 4 h, facile à moyen, baignades possibles en rivière.",
          },
          {
            name: "Capu Bracajo, Capu di a Veta, Capu Tondu",
            text: "Crêtes et sommets pour les randonneurs confirmés.",
          },
        ],
      },
      {
        title: "Plus sauvage",
        items: [
          {
            name: "Désert des Agriates",
            text: "Le sentier des douaniers vers Saleccia et le Lotu, plus long et sauvage.",
          },
          { name: "Vallée du Reginu", text: "Site Natura 2000." },
          { name: "Forêt de Tartagine", text: "Plus à l'intérieur, avec son pont génois." },
          {
            name: "Gorges de l'Asco",
            text: "Vasques et pont génois, à environ 45 minutes de route.",
          },
        ],
      },
    ],
  },
  {
    slug: "visites",
    title: "Visites et villages perchés",
    image: "/images/corse/village-3.jpg",
    paragraphs: [],
    groups: [
      {
        title: "À L'Île-Rousse",
        items: [
          {
            name: "Le centre historique",
            text: "Place Paoli, marché couvert, église de l'Immaculée-Conception, ruelles, tour génoise du Scalu et promenade de la Marinella.",
            href: "/corse/ile-rousse#vieille-ville",
          },
          {
            name: "Presqu'île de la Pietra",
            text: "Sa tour génoise et son phare.",
            href: "/corse/ile-rousse#pietra",
          },
        ],
      },
      {
        title: "Les villages perchés de Balagne",
        items: [
          {
            name: "Sant'Antonino",
            text: "Classé parmi les Plus Beaux Villages de France : un nid d'aigle aux ruelles étroites et à la vue exceptionnelle.",
          },
          {
            name: "Pigna",
            text: "Village d'artisans et de musique, ses ateliers et son atmosphère artistique.",
          },
          { name: "Corbara", text: "Un patrimoine religieux important et une église baroque." },
          {
            name: "Monticello, Speloncato, Lumio, Aregno, Cateri, Muro, Feliceto, Belgodère…",
            text: "Sur la route des villages et des artisans. À Aregno, ne manquez pas l'église polychrome.",
          },
        ],
      },
      {
        title: "Autres sites",
        items: [
          {
            name: "Citadelle de Calvi",
            text: "Incontournable, avec le port et la plage de la Pinède.",
          },
          {
            name: "Parc de Saleccia",
            text: "Jardin remarquable et botanique, idéal en famille.",
            href: "/corse/monticello#nature",
          },
          {
            name: "Tours génoises, églises baroques et romanes, chapelles et couvents",
          },
        ],
      },
    ],
  },
  {
    slug: "musees",
    title: "Musées et artisanat",
    image: "/images/corse/patrimoine-2.jpg",
    paragraphs: [],
    items: [
      {
        name: "MuseuMusica (Pigna)",
        text: "Le musée de la musique corse et méditerranéenne : instruments, audiovisuel et boutique Casa Éditions.",
      },
      { name: "Musée du Trésor de la Collégiale (Corbara)" },
      { name: "Musée privé de Guy Savelli (Corbara)" },
      {
        name: "MUDDAC – Musée des Arts de la Citadelle de Calvi",
        text: "Expositions.",
      },
      { name: "Tour du Sel et Caponnière (Calvi)", text: "Expositions." },
      {
        name: "Ateliers d'artisans",
        text: "Céramique, poterie, bijoux, lutherie… surtout à Pigna et sur la route des artisans.",
      },
    ],
  },
  {
    slug: "saveurs",
    title: "Marchés, fêtes et saveurs",
    image: "/images/corse/gastronomie-1.jpg",
    paragraphs: [],
    items: [
      {
        name: "Les marchés",
        text: "À L'Île-Rousse tous les matins, et à Calvi.",
      },
      {
        name: "Les dégustations",
        text: "Huile d'olive, vins de Balagne, charcuterie, fromages, miel, canistrelli.",
      },
      {
        name: "Les fêtes locales",
        text: "La Saint-Roch à Monticello le 16 août, les festivals de musique à Pigna (Festivoce)…",
        href: "/corse/monticello#activites",
      },
      {
        name: "Le train des plages (U Trinichellu)",
        text: "Entre L'Île-Rousse et Calvi, pour la vue et l'accès aux plages.",
        href: "/corse/ile-rousse#activites",
      },
      {
        name: "Activités nature au parc de Saleccia",
        text: "Avec son observatoire d'oiseaux.",
      },
    ],
  },
  {
    slug: "conseils",
    title: "Conseils pratiques",
    paragraphs: [],
    items: [
      {
        name: "Offices de tourisme",
        text: "À L'Île-Rousse et à Calvi : fiches randonnées, horaires et réservations.",
      },
      {
        name: "Meilleure période",
        text: "Le printemps et l'automne pour les randonnées, l'été pour la mer. Pensez à réserver les activités les plus populaires.",
      },
      {
        name: "Se déplacer",
        text: "Une voiture est conseillée pour les villages et l'intérieur, mais beaucoup d'activités sont accessibles en train ou à pied depuis L'Île-Rousse.",
      },
      {
        name: "Respecter le maquis",
        text: "Attention à la chaleur en été et au risque d'incendie : emportez toujours de l'eau.",
      },
    ],
  },
];

export const activitesGuide: TownGuide = {
  name: "La Balagne",
  breadcrumbLabel: "Que faire en Balagne",
  subtitle: "Mer, randonnées, villages perchés et saveurs, de Calvi à L'Île-Rousse",
  heroImage: "/images/corse/rando-1.jpg",
  intro: [
    "Entre Calvi et L'Île-Rousse, avec son arrière-pays, la Balagne offre de quoi remplir chaque journée de vos vacances : sports nautiques, randonnées, villages perchés, musées et saveurs locales.",
    "Voici notre sélection d'activités, à faire au départ de nos deux locations à Monticello et à L'Île-Rousse.",
  ],
  sections,
  conclusion:
    "Que vous veniez pour la mer, la randonnée ou le patrimoine, la Balagne se découvre en toute saison. Les offices de tourisme de L'Île-Rousse et de Calvi vous aideront à préparer vos sorties.",
  stayTitle: "Où séjourner en Balagne",
  stays: [
    {
      locationSlug: "casa-tignoso",
      note: "À Monticello, à 400 mètres de la plage : une base idéale pour rayonner dans toute la Balagne.",
      cta: "Découvrir la villa avec piscine chauffée à Monticello",
    },
    {
      locationSlug: "isula-rossa-bellavista",
      note: "À L'Île-Rousse, à 10 minutes à pied du centre-ville, de la plage et du port.",
      cta: "Découvrir l'appartement avec jacuzzi à L'Île-Rousse",
    },
  ],
};
