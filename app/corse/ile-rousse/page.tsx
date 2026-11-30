import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ileRousseGuide } from "@/config/ileRousse";
import { TownGuidePage } from "@/components/TownGuidePage";

const path = "/corse/ile-rousse";

export const metadata: Metadata = {
  title: "Que faire à L'Île-Rousse ? Guide de la ville et de ses plages",
  ...pageMetadata({
    title: "Que faire à L'Île-Rousse ? Guide de la ville et de ses plages — Tignoso",
    description:
      "Guide de L'Île-Rousse, en Balagne : histoire, place Paoli, marché couvert, phare de la Pietra, plages en centre-ville, train des plages et conseils pratiques.",
    path,
    image: ileRousseGuide.heroImage,
  }),
};

export default function IleRoussePage() {
  return (
    <TownGuidePage
      guide={ileRousseGuide}
      path={path}
      heading="Que faire à L'Île-Rousse ?"
    />
  );
}
