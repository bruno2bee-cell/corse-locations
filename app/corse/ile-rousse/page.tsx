import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import {
  ileRousseConclusion,
  ileRousseIntro,
  ileRousseSections,
} from "@/config/ileRousse";
import { getImageAlt } from "@/config/imageAlts";
import { getLocationBySlug } from "@/config/locations";
import { CoastlineTrace } from "@/components/CoastlineTrace";

const siteUrl = "https://www.tignoso.com";
const path = "/corse/ile-rousse";

export const metadata: Metadata = {
  title: "Que faire à L'Île-Rousse ? Guide de la ville et de ses plages",
  ...pageMetadata({
    title: "Que faire à L'Île-Rousse ? Guide de la ville et de ses plages — Tignoso",
    description:
      "Guide de L'Île-Rousse, en Balagne : histoire, place Paoli, marché couvert, phare de la Pietra, plages en centre-ville, train des plages et conseils pratiques.",
    path,
    image: ileRousseIntro.heroImage,
  }),
};

export default function IleRoussePage() {
  const bellavista = getLocationBySlug("isula-rossa-bellavista");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "TouristDestination",
      name: ileRousseIntro.name,
      description: ileRousseIntro.paragraphs[0],
      url: `${siteUrl}${path}`,
      image: `${siteUrl}${ileRousseIntro.heroImage}`,
      geo: {
        "@type": "GeoCoordinates",
        latitude: 42.6355,
        longitude: 8.9374,
      },
      containedInPlace: { "@type": "Place", name: "Balagne, Corse" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "La Balagne", item: `${siteUrl}/corse` },
        { "@type": "ListItem", position: 3, name: ileRousseIntro.name, item: `${siteUrl}${path}` },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative flex h-[50vh] items-end overflow-hidden bg-dusk-900">
        <Image
          src={ileRousseIntro.heroImage}
          alt={getImageAlt(ileRousseIntro.heroImage, ileRousseIntro.name)}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-75"
          style={{ objectPosition: "65% 50%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dusk-900 via-dusk-900/10 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-12 text-whitewash">
          <nav aria-label="Fil d'Ariane" className="font-mono text-xs uppercase tracking-[0.2em] text-stone-200">
            <Link href="/corse" className="hover:text-whitewash">
              La Balagne
            </Link>{" "}
            / Le guide
          </nav>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">
            Que faire à {ileRousseIntro.name} ?
          </h1>
          <p className="mt-2 max-w-xl text-whitewash/80">{ileRousseIntro.subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-6 py-16">
        {ileRousseIntro.paragraphs.map((p) => (
          <p key={p} className="text-lg leading-relaxed text-dusk-700">
            {p}
          </p>
        ))}
        {/* Sommaire */}
        <ul className="mt-8 flex flex-wrap gap-2">
          {ileRousseSections.map((s) => (
            <li key={s.slug}>
              <a
                href={`#${s.slug}`}
                className="inline-block rounded-full border border-dusk-700/15 px-4 py-1.5 text-sm text-dusk-700 transition-colors hover:border-terracotta hover:text-terracotta"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {ileRousseSections.map((section, i) => (
        <section
          key={section.slug}
          id={section.slug}
          className={`scroll-mt-24 py-16 ${i % 2 === 0 ? "bg-dusk-700/[0.04]" : ""}`}
        >
          <div
            className={`mx-auto max-w-6xl px-6 ${
              section.image ? "grid gap-10 lg:grid-cols-2 lg:items-center" : ""
            }`}
          >
            <div className={section.image ? "" : "max-w-3xl"}>
              <h2 className="font-display text-3xl text-dusk-900">{section.title}</h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((p) => (
                  <p key={p} className="leading-relaxed text-dusk-700">
                    {p}
                  </p>
                ))}
              </div>
              {section.items && (
                <ul className="mt-6 space-y-3">
                  {section.items.map((item) => (
                    <li key={item.name} className="border-l-2 border-terracotta pl-4">
                      <p className="font-medium text-dusk-900">{item.name}</p>
                      <p className="text-sm text-dusk-700">{item.text}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {section.image && (
              <div
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${
                  i % 2 === 1 ? "lg:order-first" : ""
                }`}
              >
                <Image
                  src={section.image}
                  alt={getImageAlt(section.image, section.title)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 576px"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </section>
      ))}

      <div className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-lg leading-relaxed text-dusk-700">{ileRousseConclusion}</p>
      </div>

      {/* Où séjourner */}
      {bellavista && (
        <section className="relative overflow-hidden bg-dusk-900 py-20 text-whitewash">
          <CoastlineTrace className="absolute inset-x-0 top-0 h-16 w-full text-stone-400/20" />
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-stone-200">
                Où séjourner à L&apos;Île-Rousse
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">{bellavista.name}</h2>
              <p className="mt-4 text-whitewash/80">{bellavista.shortDescription}</p>
              <p className="mt-3 text-whitewash/80">
                Le centre-ville, la plage et le port sont à 10 minutes à pied.
              </p>
              <Link
                href={`/locations/${bellavista.slug}`}
                className="mt-8 inline-block rounded-full bg-terracotta px-7 py-3 text-sm font-medium text-whitewash transition-colors hover:bg-terracotta-dark"
              >
                Découvrir l&apos;appartement avec jacuzzi à L&apos;Île-Rousse
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={bellavista.coverImage}
                alt={getImageAlt(bellavista.coverImage, bellavista.name)}
                fill
                sizes="(max-width: 1024px) 100vw, 576px"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
