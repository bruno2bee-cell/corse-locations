import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { activitesGuide } from "@/config/activites";
import { TownGuidePage } from "@/components/TownGuidePage";

const path = "/corse/activites";

export const metadata: Metadata = {
  title: "Que faire en Balagne ? Activités, randonnées et visites",
  ...pageMetadata({
    title: "Que faire en Balagne ? Activités, randonnées et visites — Tignoso",
    description:
      "Que faire en Balagne et à L'Île-Rousse : sports nautiques, excursions en mer, randonnées, villages perchés, musées, marchés et conseils pratiques.",
    path,
    image: activitesGuide.heroImage,
  }),
};

export default function ActivitesPage() {
  return (
    <TownGuidePage
      guide={activitesGuide}
      path={path}
      heading="Que faire en Balagne ?"
    />
  );
}
