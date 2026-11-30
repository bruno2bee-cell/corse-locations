// Types communs aux guides de ville (config/ileRousse.ts, config/monticello.ts).

export interface GuideItem {
  name: string;
  text?: string;
}

export interface GuideSection {
  slug: string; // ancre dans la page : /corse/ile-rousse#histoire
  title: string;
  paragraphs: string[];
  items?: GuideItem[];
  image?: string; // chemin vers /public/images/... (texte alternatif dans config/imageAlts.ts)
}

export interface TownGuide {
  name: string; // ex : "L'Île-Rousse"
  subtitle: string;
  heroImage: string;
  heroPosition?: string; // cadrage de la photo d'en-tête, ex : "65% 50%"
  coordinates: { lat: number; lng: number };
  intro: string[];
  sections: GuideSection[];
  conclusion: string;
  // Logement mis en avant en bas de page
  stay: { locationSlug: string; note: string; cta: string };
}
