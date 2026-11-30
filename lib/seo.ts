import type { Metadata } from "next";
import { getImageAlt } from "@/config/imageAlts";

// Réglages communs à toutes les pages pour les aperçus de partage
// (Facebook, WhatsApp, LinkedIn, X...). Next.js remplace entièrement le bloc
// openGraph du layout dès qu'une page définit le sien : on repart donc
// toujours de ces valeurs.
export const siteOpenGraph = {
  type: "website",
  locale: "fr_FR",
  siteName: "Tignoso",
} as const;

export const defaultOgImage = "/images/corse/og-cover.jpg";

/**
 * Métadonnées d'une page : title, meta description et aperçu de partage
 * (Open Graph) avec le même titre, la même description et l'URL de la page.
 * `title` est le titre complet tel qu'il doit apparaître dans l'aperçu.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = defaultOgImage,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Pick<Metadata, "description" | "openGraph"> {
  return {
    description,
    openGraph: {
      ...siteOpenGraph,
      title,
      description,
      url: path,
      images: [{ url: image, alt: getImageAlt(image, title) }],
    },
  };
}
