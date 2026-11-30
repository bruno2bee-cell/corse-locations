// Types communs aux guides (config/ileRousse.ts, config/monticello.ts,
// config/activites.ts).

export interface GuideItem {
  name: string;
  text?: string;
  href?: string; // lien interne facultatif, ex : "/corse/ile-rousse#pietra"
}

export interface GuideSection {
  slug: string; // ancre dans la page : /corse/ile-rousse#histoire
  title: string;
  paragraphs: string[];
  items?: GuideItem[];
  // Sous-groupes facultatifs, affichés avec un sous-titre (h3)
  groups?: { title: string; items: GuideItem[] }[];
  image?: string; // chemin vers /public/images/... (texte alternatif dans config/imageAlts.ts)
}

export interface GuideStay {
  locationSlug: string;
  note: string;
  cta: string;
}

export interface TownGuide {
  name: string; // ex : "L'Île-Rousse" (données structurées)
  breadcrumbLabel?: string; // libellé dans le fil d'Ariane, par défaut `name`
  subtitle: string;
  heroImage: string;
  heroPosition?: string; // cadrage de la photo d'en-tête, ex : "65% 50%"
  coordinates?: { lat: number; lng: number };
  intro: string[];
  sections: GuideSection[];
  conclusion: string;
  // Logement(s) mis en avant en bas de page
  stayTitle: string; // ex : "Où séjourner à L'Île-Rousse"
  stays: GuideStay[];
}
