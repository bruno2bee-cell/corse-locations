import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Bath, Bed, Maximize, MapPin, Users } from "lucide-react";
import { amenityLabels, locations, getLocationBySlug } from "@/config/locations";
import { Gallery } from "@/components/Gallery";
import { getImageAlt } from "@/config/imageAlts";
import { AvailabilityCalendar } from "@/components/AvailabilityCalendar";
import { LocationMap } from "@/components/LocationMap";

// Guide de ville associé à chaque village (lien affiché sous « À proximité »)
const townGuides: Record<string, { href: string; label: string }> = {
  "L'Île-Rousse": {
    href: "/corse/ile-rousse",
    label: "Que faire à L'Île-Rousse ? Notre guide de la ville et de ses plages",
  },
  Monticello: {
    href: "/corse/monticello",
    label: "Que faire à Monticello ? Notre guide du village et de ses environs",
  },
};

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};
  const highlight =
    location.slug === "casa-tignoso"
      ? "Villa avec piscine"
      : "Appartement jacuzzi & terrasse";
  const title = `${location.name} — ${highlight}, ${location.village}`;
  const description = location.metaDescription;
  return {
    title: { absolute: title },
    ...pageMetadata({
      title,
      description,
      path: `/locations/${location.slug}`,
      image: location.coverImage,
    }),
  };
}

const factItems = (location: ReturnType<typeof getLocationBySlug>) =>
  location
    ? [
        { icon: Users, label: `${location.capacity} voyageurs` },
        { icon: Bed, label: `${location.bedrooms} chambres` },
        { icon: Bath, label: `${location.bathrooms} salle(s) de bain` },
        { icon: Maximize, label: `${location.surfaceM2} m²` },
      ]
    : [];

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: location.name,
    description: location.shortDescription,
    image: [location.coverImage, ...location.gallery.slice(0, 4)],
    address: {
  "@type": "PostalAddress",
  streetAddress:
    location.slug === "casa-tignoso"
      ? "89 Strada Di a Murza, lieu-dit Castelaccio"
      : "Résidence Odysséa, 34 boulevard Pierre Pasquini",
  postalCode: "20220",
  addressLocality: location.village,
  addressRegion: "Corse",
  addressCountry: "FR",
},
    geo: {
      "@type": "GeoCoordinates",
      latitude: location.coordinates.lat,
      longitude: location.coordinates.lng,
    },
    telephone: "+33686914662",
    priceRange: location.priceIndication,
    numberOfRooms: location.bedrooms,
    petsAllowed: location.amenities.includes("animaux"),
    amenityFeature: location.amenities.map((a) => ({
      "@type": "LocationFeatureSpecification",
      name: amenityLabels[a],
    })),
    ...(location.rating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: location.rating,
        reviewCount: location.reviewCount,
      },
    }),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: "https://www.tignoso.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: location.name,
        item: `https://www.tignoso.com/locations/${location.slug}`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: location.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {location.faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="relative flex h-[60vh] items-end overflow-hidden bg-dusk-900">
        <Image
    src={location.coverImage}
    alt={getImageAlt(location.coverImage, location.name)}
    fill
    priority
    sizes="100vw"
    className="object-cover opacity-80"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-dusk-900 via-dusk-900/10 to-transparent" />
  <div className="absolute top-6 left-6 w-32 sm:w-40">
    <Image
      src={location.logo}
      alt={`Logo ${location.name}`}
      width={400}
      height={260}
      sizes="160px"
      className="w-full h-auto rounded-lg shadow-lg"
    />
  </div>
  <div className="relative mx-auto w-full max-w-6xl px-6 pb-12 text-whitewash">
<p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-stone-200">
            <MapPin size={13} /> {location.village}, Balagne
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">{location.name}</h1>
          <p className="mt-2 text-terracotta">{location.tagline}</p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-16 lg:grid-cols-[1fr_360px]">
          <div>
            {/* Repères rapides */}
            <div className="flex flex-wrap gap-6 border-b border-dusk-700/10 pb-8 font-mono text-sm text-dusk-700">
              {factItems(location).map(({ icon: Icon, label }) => (
                <span key={label} className="flex items-center gap-2">
                  <Icon size={16} className="text-terracotta" /> {label}
                </span>
              ))}
            </div>

            {/* Description */}
            <div className="mt-8 space-y-4 text-dusk-700">
              {location.longDescription.map((p, i) => (
                <p key={i} className="leading-relaxed">{p}</p>
              ))}
            </div>

            {/* Équipements */}
            <div className="mt-12">
              <h2 className="font-display text-2xl text-dusk-900">Équipements</h2>
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {location.amenities.map((a) => (
                  <li
                    key={a}
                    className="rounded-lg bg-dusk-700/[0.04] px-3 py-2.5 text-sm text-dusk-700"
                  >
                    {amenityLabels[a]}
                  </li>
                ))}
              </ul>
            </div>

     {/* Galerie */}
<div className="mt-12">
  <div className="flex items-center gap-4">
    <Image
      src={location.logoClair}
      alt={`Logo ${location.name}`}
      width={200}
      height={130}
      sizes="112px"
      className="w-24 h-auto sm:w-28"
    />
    <h2 className="font-display text-2xl text-dusk-900">Photos</h2>
  </div>
  <div className="mt-5">
    <Gallery images={location.gallery} alt={location.name} />
  </div>
  <Link
    href="/galerie"
    className="mt-5 inline-block text-sm font-medium text-dusk-900 underline decoration-terracotta decoration-2 underline-offset-4 hover:text-terracotta"
  >
    Voir la galerie photo de nos deux locations et de la Balagne →
  </Link>
</div>

            {/* À proximité */}
            <div className="mt-12">
              <h2 className="font-display text-2xl text-dusk-900">À proximité</h2>
              <ul className="mt-5 space-y-4">
                {location.nearby.map((poi) => (
                  <li key={poi.name} className="flex justify-between gap-4 border-b border-dusk-700/10 pb-4">
                    <div>
                      <p className="font-medium text-dusk-900">{poi.name}</p>
                      <p className="mt-1 text-sm text-dusk-700">{poi.description}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-dusk-500">
                      {poi.distanceKm} km
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/corse"
                className="mt-5 inline-block text-sm font-medium text-dusk-900 underline decoration-terracotta decoration-2 underline-offset-4 hover:text-terracotta"
              >
                Plages, villages perchés et randonnées : notre guide de la Balagne →
              </Link>
              {townGuides[location.village] && (
                <Link
                  href={townGuides[location.village].href}
                  className="mt-3 block text-sm font-medium text-dusk-900 underline decoration-terracotta decoration-2 underline-offset-4 hover:text-terracotta"
                >
                  {townGuides[location.village].label} →
                </Link>
              )}
              <Link
                href="/corse/activites"
                className="mt-3 block text-sm font-medium text-dusk-900 underline decoration-terracotta decoration-2 underline-offset-4 hover:text-terracotta"
              >
                Que faire en Balagne ? Activités, randonnées et visites →
              </Link>
            </div>

            {/* Carte */}
            <div className="mt-12">
              <h2 className="font-display text-2xl text-dusk-900">Localisation</h2>
              <div className="mt-5">
                <LocationMap
                  lat={location.coordinates.lat}
                  lng={location.coordinates.lng}
                  label={location.name}
                />
              </div>
            </div>

            {/* Questions fréquentes */}
            {location.faq.length > 0 && (
              <div className="mt-12">
                <h2 className="font-display text-2xl text-dusk-900">Questions fréquentes</h2>
                <dl className="mt-5 space-y-4">
                  {location.faq.map((item) => (
                    <div key={item.question} className="border-b border-dusk-700/10 pb-4">
                      <dt className="font-medium text-dusk-900">{item.question}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-dusk-700">{item.answer}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          {/* Colonne calendrier / réservation, collante sur desktop */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-sm text-dusk-500">{location.priceIndication}</p>
            <div className="mt-4">
            <AvailabilityCalendar slug={location.slug} airbnbUrl={location.externalLinks.airbnb} rating={location.rating} reviewCount={location.reviewCount} />
            </div>
            {location.externalLinks.booking && (
              <a
                href={location.externalLinks.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-center text-sm text-dusk-500 underline hover:text-terracotta"
              >
                Voir aussi sur Booking.com
              </a>
            )}
            <p className="mt-6 text-sm text-dusk-700">
              Une question sur {location.name} ou envie de réserver en direct ?{" "}
              <Link
                href="/contact"
                className="font-medium text-dusk-900 underline decoration-terracotta decoration-2 underline-offset-4 hover:text-terracotta"
              >
                Contactez-nous pour votre séjour à {location.village}
              </Link>
              .
            </p>
          </aside>
        </div>

        {/* Lien vers l'autre location */}
        <div className="mt-20 border-t border-dusk-700/10 pt-10 text-center">
          <p className="text-sm text-dusk-500">Vous hésitez encore ?</p>
          {locations
            .filter((l) => l.slug !== location.slug)
            .map((other) => (
              <Link
                key={other.slug}
                href={`/locations/${other.slug}`}
                className="mt-2 inline-block font-display text-2xl text-dusk-900 underline decoration-terracotta decoration-2 underline-offset-4 hover:text-terracotta"
              >
                Découvrez aussi {other.name} →
              </Link>
            ))}
        </div>
      </div>
    </>
  );
}
