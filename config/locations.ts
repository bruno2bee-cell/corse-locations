// ============================================================================
// CONFIGURATION DES LOCATIONS
// ----------------------------------------------------------------------------
// Ce fichier est LE seul endroit à modifier pour mettre à jour les textes,
// équipements, photos et flux de calendrier de tes deux locations.
// Aucune connaissance en code n'est nécessaire pour éditer ce fichier :
// remplace juste les valeurs entre guillemets.
// ============================================================================
 
export type Amenity =
  | "wifi"
  | "parking"
  | "clim"
  | "piscine"
| "jacuzzi"
  | "vue-mer"
  | "jardin"
  | "cuisine-equipee"
  | "lave-linge"
  | "terrasse"
  | "barbecue"
  | "animaux"
  | "acces-plage";
 
export const amenityLabels: Record<Amenity, string> = {
  wifi: "Wifi haut débit",
  parking: "Parking privé",
  clim: "Climatisation",
  piscine: "Piscine",
 jacuzzi: "Jacuzzi privatif",
  "vue-mer": "Vue mer",
  jardin: "Jardin privatif",
  "cuisine-equipee": "Cuisine équipée",
  "lave-linge": "Lave-linge",
  terrasse: "Terrasse",
  barbecue: "Barbecue",
  animaux: "Animaux acceptés",
  "acces-plage": "Accès plage à pied",
};
 
export interface IcalFeed {
  // Nom affiché en interne uniquement (ex: "Airbnb", "Booking.com", "Réservations directes")
  label: string;
  // URL du flux iCal (.ics) — à récupérer dans les paramètres de calendrier
  // de chaque plateforme ("Exporter le calendrier" / "Synchronisation calendrier").
  url: string;
};
 
export interface PointOfInterest {
  name: string;
  category: "plage" | "village" | "restaurant" | "randonnee" | "commerce";
  distanceKm: number;
  description: string;
}
 
export interface FaqItem {
  question: string;
  answer: string;
}
 
export interface Location {
  slug: string; // utilisé dans l'URL : /locations/casa-tignoso
  name: string;
  tagline: string;
  shortDescription: string; // affichée sur la page d'accueil
  // Texte affiché par Google sous le titre de la page (idéalement 140-160 caractères) :
  // ville + équipement phare.
  metaDescription: string;
  longDescription: string[]; // paragraphes affichés sur la page dédiée
  village: string; // ex: "Sant'Antonino"
  capacity: number;
  bedrooms: number;
  bathrooms: number;
  surfaceM2: number;
  amenities: Amenity[];
  coordinates: { lat: number; lng: number };
  coverImage: string;
logo: string;
logoClair: string;
  gallery: string[]; // chemins vers /public/images/...
  nearby: PointOfInterest[];
  // Questions fréquentes affichées en bas de la page de la location
  faq: FaqItem[];
  externalLinks: {
    airbnb?: string;
    booking?: string;
  };
  icalFeeds: IcalFeed[];
  priceIndication: string; // ex: "À partir de 120€/nuit" — reste volontairement flou, pas de moteur de réservation
 rating?: number;
  reviewCount?: number;
}
 
export const locations: Location[] = [
  {
    slug: "casa-tignoso",
    name: "Casa Tignoso",
    tagline: "Villa calme avec vue mer, à deux pas des plages de Monticello",
    metaDescription:
      "Villa à louer à Monticello avec piscine chauffée à débordement et vue mer : 4 chambres et 4 salles de bain, 8 voyageurs, plage à 400 m. Balagne, Corse.",
    shortDescription:
      "Villa avec piscine chauffée à débordement et vue sur la baie, à quelques minutes à pied des plages et du centre de Monticello.",
   longDescription: [
        "Bienvenue à Casa Tignoso, une demeure paisible et entièrement climatisée, idéalement située à Monticello. Nichée dans un cadre verdoyant et reposant, cette villa offre une vue mer apaisante et tout le confort nécessaire pour des vacances inoubliables en famille ou entre amis.",
        "La villa dispose de 4 chambres spacieuses, toutes équipées de lits doubles et chacune dotée de sa salle de bain privative. Vous profiterez d'une grande terrasse ensoleillée et d'une piscine chauffée à débordement avec vue sur la mer, parfaite pour se détendre à toute heure de la journée.",
        "Pour les moments de détente et de jeux, la propriété propose également une salle de jeux, un terrain de badminton et un espace pétanque. Les familles avec jeunes enfants seront particulièrement bien accueillies : lits parapluie, poussettes et chaise haute sont mis à disposition.",
        "La villa dispose de 4 places de parking privatives, dont une équipée d'une borne de recharge pour véhicule électrique. Boulangerie, supérette, centre-ville et plages sont accessibles en quelques minutes.",
      ],
    village: "Monticello",
    capacity: 8,
    bedrooms: 4,
    bathrooms: 4,
    surfaceM2: 200,
     amenities: [
        "wifi",
        "parking",
        "clim",
        "piscine",
        "vue-mer",
        "cuisine-equipee",
        "terrasse",
        "acces-plage",
      ],
   coordinates: { lat: 42.629528, lng: 8.951083 },
    coverImage: "/images/villa-mare/cover.jpg",
   logo: "/images/villa-mare/logo-tignoso.jpg",
logoClair: "/images/villa-mare/logo-tignoso-clair.png",
    gallery: [
  "/images/villa-mare/salon.jpg",
  "/images/villa-mare/terrasse.jpg",
  "/images/villa-mare/chambre-1.jpg",
  "/images/villa-mare/chambre-2.jpg",
  "/images/villa-mare/cuisine.jpg",
  "/images/villa-mare/vue-mer.jpg",
  "/images/villa-mare/chambre-3.jpg",
  "/images/villa-mare/chambre-4.jpg",
  "/images/villa-mare/salle-de-bain-chambre-2.jpg",
  "/images/villa-mare/salle-de-bain-chambre-3.jpg",
  "/images/villa-mare/salle-de-bain-chambre-4.jpg",
  "/images/villa-mare/salle-de-jeux-1.jpg",
  "/images/villa-mare/salle-de-jeux-2.jpg",
  "/images/villa-mare/corner-sport.jpg",
  "/images/villa-mare/piscine-1.jpg",
  "/images/villa-mare/piscine-2.jpg",
  "/images/villa-mare/terrain-badminton.jpg",
  "/images/villa-mare/terrain-de-petanque.jpg",
  "/images/villa-mare/dressing-chambre-1.jpg",
  "/images/villa-mare/salon-marocain-le-soir.jpg",
],
    nearby: [
      {
        name: "Plage la plus proche",
        category: "plage",
        distanceKm: 0.4,
        description: "Une plage de sable fin aux eaux turquoise, accessible en quelques minutes à pied, idéale pour se baigner ou se détendre en famille.",
      },
      {
        name: "Centre de Monticello",
        category: "village",
        distanceKm: 1,
        description: "Un village typique de Balagne avec ses ruelles pittoresques, ses commerces et ses restaurants.",
      },
      {
        name: "Supérette et boulangerie",
        category: "commerce",
        distanceKm: 0.25,
        description: "Pour les courses du quotidien et le pain frais, à deux pas de la villa.",
      },
    ],
    faq: [
      {
        question: "La piscine est-elle chauffée ?",
        answer: "Oui, la piscine à débordement de Casa Tignoso est chauffée d'avril à novembre.",
      },
      {
        question: "À quelle distance se trouve la plage ?",
        answer: "La plage la plus proche est à 400 mètres de la villa, accessible à pied.",
      },
      {
        question: "Y a-t-il des commerces à proximité ?",
        answer: "Une supérette et une boulangerie se trouvent à 250 mètres. Le centre de Monticello est à 1 km.",
      },
      {
        question: "Combien de personnes peut accueillir la villa ?",
        answer: "Jusqu'à 8 voyageurs, dans 4 chambres avec lit double, chacune dotée de sa salle de bain privative.",
      },
      {
        question: "Peut-on se garer sur place ?",
        answer: "Oui, la villa dispose de 4 places de parking privatives, dont une équipée d'une borne de recharge pour véhicule électrique.",
      },
    ],
    externalLinks: {
      airbnb: "https://www.airbnb.ch/rooms/51254967",
    },
    icalFeeds: [
      {
        label: "Airbnb",
   url: "https://fr.airbnb.ch/calendar/ical/51254967.ics?t=9bd2e5661dd24884ae8e41f6eb06f08d",
        },
        {
  label: "Abritel",
  url: "https://www.abritel.fr/icalendar/ffced06c87c4459a86f5884546c54b78.ics?nonTentative",
},
{
  label: "Interhome",
  url: "https://ws.interhome.com/ih/b2p/v0100/partners/FR73571/objects/FR9254.602.1/ical?hmac=+lG/dEg6GJ5dXuHKFWzMafGQImLRSjgN6tiEkuYt+vs=&ob=true",
},
    ],
  priceIndication: "À partir de 428 € / nuit selon saison",
   rating: 5.0,
      reviewCount: 8,
  },
  {
    slug: "isula-rossa-bellavista",
    name: "IsulaRossa Bellavista",
    tagline: "Penthouse avec jacuzzi et vue panoramique, à L'Île-Rousse",
    metaDescription:
      "Appartement à louer à L'Île-Rousse avec jacuzzi privatif et terrasse de 100 m² vue mer : penthouse de 2023, 3 chambres, 6 voyageurs, plage à 800 m.",
    shortDescription:
      "Penthouse récent (2023) de 128 m² avec 100 m² de terrasse et jacuzzi, vue panoramique sur L'Île-Rousse, les Agriates et le Cap Corse.",
    longDescription: [
   "Sur une surface spacieuse de 128 m², complétée par une terrasse exceptionnelle de 100 m², imaginez-vous vous détendre dans le jacuzzi tout en admirant une vue mer époustouflante. Les panoramas à couper le souffle s'étendent sur L'Île-Rousse, les Agriates, le Cap Corse, Monticello et les majestueuses montagnes environnantes.",
"L'appartement se compose de trois chambres, chacune disposant de sa propre terrasse privée, offrant intimité et vues exclusives à tous les occupants. Deux salles de bain modernes et deux WC assurent un confort optimal.",
"Construit en 2023, ce penthouse neuf se distingue par sa modernité et ses équipements de qualité. La climatisation intégrale vous garantit la fraîcheur même lors des plus chaudes journées d'été, tandis que l'agencement et la décoration soignés créent une ambiance chaleureuse et accueillante pour vous et vos proches.",
    ],
    village: "L'Île-Rousse",
    capacity: 6,
    bedrooms: 3,
    bathrooms: 2,
    surfaceM2: 128,
    amenities: [
      "wifi",
      "clim",
      "vue-mer",
     "jacuzzi",
      "cuisine-equipee",
      "terrasse",
      "parking",
      "acces-plage",
    ],
    coordinates: { lat: 42.631672, lng: 8.927675 },
    coverImage: "/images/casa-monte/cover.jpg",
   logo: "/images/casa-monte/logo-bellavista-navy.png",
logoClair: "/images/casa-monte/logo-bellavista-clair.png",
    gallery: [
     "/images/casa-monte/cuisine.jpg",
"/images/casa-monte/chambre-1.jpg",
"/images/casa-monte/chambre-2.jpg",
"/images/casa-monte/chambre-3.jpg",
"/images/casa-monte/terrasse.jpg",
"/images/casa-monte/vue-mer.jpg",
  "/images/casa-monte/salon.jpg",
  "/images/casa-monte/spa.jpg",
  "/images/casa-monte/spa-la-nuit.jpg",
  "/images/casa-monte/vue-agriates.jpg",
],
    nearby: [
      {
        name: "Centre-ville et port de L'Île-Rousse",
        category: "village",
        distanceKm: 0.8,
        description: "Le cœur animé de L'Île-Rousse avec son port, ses commerces, ses restaurants et son marché couvert, à 10 minutes à pied de l'appartement.",
      },
      {
        name: "Plage la plus proche",
        category: "plage",
        distanceKm: 0.8,
        description: "Une plage de sable fin aux eaux cristallines, à 10 minutes à pied.",
      },
      {
        name: "Centre commercial Leclerc",
        category: "commerce",
        distanceKm: 0.5,
        description: "Pour faire toutes vos courses à proximité de l'appartement.",
      },
    ],
    faq: [
      {
        question: "Le jacuzzi est-il privatif ?",
        answer: "Oui, le jacuzzi est privatif et chauffé toute l'année. Il se trouve sur la terrasse de 100 m² avec vue mer.",
      },
      {
        question: "À quelle distance se trouvent la plage et le centre-ville ?",
        answer: "Le centre-ville, la plage et le port de L'Île-Rousse sont à environ 800 mètres, soit 10 minutes à pied.",
      },
      {
        question: "Y a-t-il des commerces à proximité ?",
        answer: "Oui, un centre commercial Leclerc se trouve à 500 mètres de l'appartement.",
      },
      {
        question: "Combien de personnes peut accueillir l'appartement ?",
        answer: "Jusqu'à 6 voyageurs, dans 3 chambres disposant chacune de sa propre terrasse privée, avec 2 salles de bain.",
      },
    ],
    externalLinks: {
      airbnb: "https://www.airbnb.ch/rooms/776763722570318905",
    },
    icalFeeds: [
      {
        label: "Airbnb",
       url: "https://fr.airbnb.ch/calendar/ical/776763722570318905.ics?t=25ff61fbba694757aefd0fa6d072cad7",
        },
        {
  label: "Interhome",
  url: "https://ws.interhome.com/ih/b2p/v0100/partners/FR73571/objects/FR9248.642.1/ical?hmac=Ce93pMv2y6JqPU1ADbtGwFfGpot5UHWD+xg5H8bfBJk=&ob=true",
},
{
  label: "Abritel",
  url: "https://www.abritel.fr/icalendar/003ef49db41b4feba4b0ba83d33fde80.ics?nonTentative",
},
    ],
    priceIndication: "À partir de 230 € / nuit selon saison",
   rating: 4.82,
      reviewCount: 28,
  },
];
 
export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}
 
