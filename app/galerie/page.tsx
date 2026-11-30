import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { GalleryFiltered } from "./GalleryFiltered";

export const metadata: Metadata = {
  title: "Galerie photo",
  ...pageMetadata({
    title: "Galerie photo — Tignoso",
    description:
      "Photos de la villa avec piscine chauffée à Monticello, de l'appartement avec jacuzzi et terrasse à L'Île-Rousse, et des paysages de Balagne.",
    path: "/galerie",
    image: "/images/villa-mare/piscine-1.jpg",
  }),
};

export default function GaleriePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">Galerie</p>
      <h1 className="mt-3 font-display text-4xl text-dusk-900">
        Les locations et la Balagne en images
      </h1>
      <p className="mt-4 max-w-xl text-dusk-700">
        Un aperçu de nos deux maisons et de la région qui les entoure.
      </p>
      <div className="mt-10">
        <GalleryFiltered />
      </div>
    </div>
  );
}
