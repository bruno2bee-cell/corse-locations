// ============================================================================
// TEXTES ALTERNATIFS DES PHOTOS (attribut alt)
// ----------------------------------------------------------------------------
// Un texte descriptif et unique par photo : il est lu par les lecteurs d'écran
// et utilisé par Google Images pour comprendre ce que montre la photo.
// Quand tu ajoutes une photo dans config/locations.ts ou config/region.ts,
// ajoute ici une ligne avec son chemin et une courte description.
// ⚠️ IsulaRossa Bellavista n'a PAS de piscine : jacuzzi, terrasse, vue mer.
// ============================================================================

const TIGNOSO = "Casa Tignoso, Monticello";
const BELLAVISTA = "IsulaRossa Bellavista, L'Île-Rousse";

export const imageAlts: Record<string, string> = {
  // --- Casa Tignoso (villa avec piscine chauffée à débordement, vue mer, Monticello) ---
  "/images/villa-mare/cover.jpg": `Villa avec piscine chauffée à débordement et vue mer — ${TIGNOSO}`,
  "/images/villa-mare/salon.jpg": `Salon climatisé de la villa — ${TIGNOSO}`,
  "/images/villa-mare/terrasse.jpg": `Grande terrasse ensoleillée de la villa — ${TIGNOSO}`,
  "/images/villa-mare/vue-mer.jpg": `Vue mer depuis la villa — ${TIGNOSO}`,
  "/images/villa-mare/cuisine.jpg": `Cuisine équipée de la villa — ${TIGNOSO}`,
  "/images/villa-mare/chambre-1.jpg": `Chambre 1 avec lit double — ${TIGNOSO}`,
  "/images/villa-mare/dressing-chambre-1.jpg": `Dressing de la chambre 1 — ${TIGNOSO}`,
  "/images/villa-mare/chambre-2.jpg": `Chambre 2 avec lit double — ${TIGNOSO}`,
  "/images/villa-mare/salle-de-bain-chambre-2.jpg": `Salle de bain privative de la chambre 2 — ${TIGNOSO}`,
  "/images/villa-mare/chambre-3.jpg": `Chambre 3 avec lit double — ${TIGNOSO}`,
  "/images/villa-mare/salle-de-bain-chambre-3.jpg": `Salle de bain privative de la chambre 3 — ${TIGNOSO}`,
  "/images/villa-mare/chambre-4.jpg": `Chambre 4 avec lit double — ${TIGNOSO}`,
  "/images/villa-mare/salle-de-bain-chambre-4.jpg": `Salle de bain privative de la chambre 4 — ${TIGNOSO}`,
  "/images/villa-mare/salle-de-jeux-1.jpg": `Salle de jeux de la villa — ${TIGNOSO}`,
  "/images/villa-mare/salle-de-jeux-2.jpg": `Salle de jeux, autre vue — ${TIGNOSO}`,
  "/images/villa-mare/corner-sport.jpg": `Coin sport de la villa — ${TIGNOSO}`,
  "/images/villa-mare/piscine-1.jpg": `Piscine chauffée à débordement avec vue mer — ${TIGNOSO}`,
  "/images/villa-mare/piscine-2.jpg": `Piscine à débordement au coucher du soleil — ${TIGNOSO}`,
  "/images/villa-mare/terrain-badminton.jpg": `Terrain de badminton de la propriété — ${TIGNOSO}`,
  "/images/villa-mare/terrain-de-petanque.jpg": `Espace pétanque de la propriété — ${TIGNOSO}`,
  "/images/villa-mare/salon-marocain-le-soir.jpg": `Salon marocain le soir — ${TIGNOSO}`,

  // --- IsulaRossa Bellavista (penthouse avec jacuzzi, L'Île-Rousse) ---
  "/images/casa-monte/cover.jpg": `Penthouse avec jacuzzi et terrasse vue mer — ${BELLAVISTA}`,
  "/images/casa-monte/terrasse.jpg": `Terrasse de 100 m² avec vue mer — ${BELLAVISTA}`,
  "/images/casa-monte/spa.jpg": `Jacuzzi privatif sur la terrasse — ${BELLAVISTA}`,
  "/images/casa-monte/spa-la-nuit.jpg": `Jacuzzi privatif de nuit — ${BELLAVISTA}`,
  "/images/casa-monte/vue-mer.jpg": `Vue mer panoramique depuis le penthouse — ${BELLAVISTA}`,
  "/images/casa-monte/vue-agriates.jpg": `Vue sur les Agriates depuis le penthouse — ${BELLAVISTA}`,
  "/images/casa-monte/salon.jpg": `Salon climatisé du penthouse — ${BELLAVISTA}`,
  "/images/casa-monte/cuisine.jpg": `Cuisine équipée du penthouse — ${BELLAVISTA}`,
  "/images/casa-monte/chambre-1.jpg": `Chambre 1 du penthouse — ${BELLAVISTA}`,
  "/images/casa-monte/chambre-2.jpg": `Chambre 2 du penthouse — ${BELLAVISTA}`,
  "/images/casa-monte/chambre-3.jpg": `Chambre 3 du penthouse — ${BELLAVISTA}`,
  "/images/casa-monte/corner-sport.jpg": `Coin sport du penthouse — ${BELLAVISTA}`,

  // --- La Balagne ---
  "/images/corse/hero.jpg": "Crique aux eaux turquoise et rochers de granit en Corse",
  "/images/corse/hero-region.jpg": "Citadelle de Calvi illuminée au crépuscule, en Balagne",
  "/images/corse/og-cover.jpg": `Piscine chauffée de Casa Tignoso à Monticello et jacuzzi vue mer d'IsulaRossa Bellavista à L'Île-Rousse`,
  "/images/corse/plage-1.jpg": "Plage de sable fin aux eaux turquoise en Balagne",
  "/images/corse/plage-2.jpg": "Bord de mer en Balagne, côte nord-ouest de la Corse",
  "/images/corse/plage-3.jpg": "Plage de sable blanc et eaux turquoise en Balagne",
  "/images/corse/ile-rousse-plage-nuit.jpg": "Plage et front de mer de L'Île-Rousse à la tombée de la nuit",
  "/images/corse/village-1.jpg": "Village perché de la Balagne",
  "/images/corse/village-2.jpg": "Citadelle de Calvi et son golfe, au pied des montagnes de Balagne",
  "/images/corse/village-3.jpg": "Village de Balagne dominant la mer",
  "/images/corse/rando-1.jpg": "Sentier côtier de randonnée face à la mer et aux montagnes enneigées de Balagne",
  "/images/corse/rando-2.jpg": "Randonnée entre mer et montagne en Balagne",
  "/images/corse/gastronomie-1.jpg": "Spécialités corses de Balagne",
  "/images/corse/gastronomie-2.jpg": "Produits du terroir corse",
  "/images/corse/patrimoine-1.jpg": "Petit port de pêche et maisons colorées en bord de mer, Corse",
  "/images/corse/patrimoine-2.jpg": "Patrimoine de la Balagne, Haute-Corse",
  "/images/corse/ile-rousse-phare-tramonto.jpg": "Phare de la Pietra au coucher du soleil, L'Île-Rousse",
};

/**
 * Renvoie le texte alternatif d'une photo. Si la photo n'est pas encore
 * renseignée ci-dessus, on utilise `fallback` (ex : le nom de la location).
 */
export function getImageAlt(src: string, fallback: string): string {
  return imageAlts[src] ?? fallback;
}
