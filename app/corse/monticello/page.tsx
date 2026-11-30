import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { monticelloGuide } from "@/config/monticello";
import { TownGuidePage } from "@/components/TownGuidePage";

const path = "/corse/monticello";

export const metadata: Metadata = {
  title: "Que faire à Monticello ? Guide du village et de ses environs",
  ...pageMetadata({
    title: "Que faire à Monticello ? Guide du village et de ses environs — Tignoso",
    description:
      "Guide de Monticello, village perché de Balagne près de L'Île-Rousse : patrimoine, parc de Saleccia, plages à proximité, activités et fête de la Saint-Roch.",
    path,
    image: monticelloGuide.heroImage,
  }),
};

export default function MonticelloPage() {
  return (
    <TownGuidePage
      guide={monticelloGuide}
      path={path}
      heading="Que faire à Monticello ?"
    />
  );
}
