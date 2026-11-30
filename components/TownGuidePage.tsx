import Image from "next/image";
import Link from "next/link";
import type { GuideItem, TownGuide } from "@/config/guides";
import { getImageAlt } from "@/config/imageAlts";
import { getLocationBySlug } from "@/config/locations";
import { CoastlineTrace } from "@/components/CoastlineTrace";

const siteUrl = "https://www.tignoso.com";

function GuideItemList({ items }: { items: GuideItem[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item.name} className="border-l-2 border-terracotta pl-4">
          <p className="font-medium text-dusk-900">
            {item.href ? (
              <Link
                href={item.href}
                className="underline decoration-terracotta decoration-2 underline-offset-4 hover:text-terracotta"
              >
                {item.name}
              </Link>
            ) : (
              item.name
            )}
          </p>
          {item.text && <p className="text-sm text-dusk-700">{item.text}</p>}
        </li>
      ))}
    </ul>
  );
}

// Mise en page commune des guides (/corse/ile-rousse, /corse/monticello,
// /corse/activites).
export function TownGuidePage({
  guide,
  path,
  heading,
}: {
  guide: TownGuide;
  path: string;
  heading: string; // titre h1 affiché
}) {
  const stays = guide.stays.flatMap((stay) => {
    const location = getLocationBySlug(stay.locationSlug);
    return location ? [{ ...stay, location }] : [];
  });

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "TouristDestination",
      name: guide.name,
      description: guide.intro[0],
      url: `${siteUrl}${path}`,
      image: `${siteUrl}${guide.heroImage}`,
      ...(guide.coordinates && {
        geo: {
          "@type": "GeoCoordinates",
          latitude: guide.coordinates.lat,
          longitude: guide.coordinates.lng,
        },
      }),
      containedInPlace: { "@type": "Place", name: "Balagne, Corse" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "La Balagne", item: `${siteUrl}/corse` },
        { "@type": "ListItem", position: 3, name: guide.breadcrumbLabel ?? guide.name, item: `${siteUrl}${path}` },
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
          src={guide.heroImage}
          alt={getImageAlt(guide.heroImage, guide.name)}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-75"
          style={{ objectPosition: guide.heroPosition ?? "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dusk-900 via-dusk-900/10 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-12 text-whitewash">
          <nav aria-label="Fil d'Ariane" className="font-mono text-xs uppercase tracking-[0.2em] text-stone-200">
            <Link href="/corse" className="hover:text-whitewash">
              La Balagne
            </Link>{" "}
            / Le guide
          </nav>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">{heading}</h1>
          <p className="mt-2 max-w-xl text-whitewash/80">{guide.subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="space-y-4">
          {guide.intro.map((p) => (
            <p key={p} className="text-lg leading-relaxed text-dusk-700">
              {p}
            </p>
          ))}
        </div>
        {/* Sommaire */}
        <ul className="mt-8 flex flex-wrap gap-2">
          {guide.sections.map((s) => (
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

      {guide.sections.map((section, i) => (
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
              {section.items && <GuideItemList items={section.items} />}
              {section.groups?.map((group) => (
                <div key={group.title} className="mt-8">
                  <h3 className="font-display text-xl text-dusk-900">{group.title}</h3>
                  <GuideItemList items={group.items} />
                </div>
              ))}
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
        <p className="text-lg leading-relaxed text-dusk-700">{guide.conclusion}</p>
        {path !== "/corse/activites" && (
          <Link
            href="/corse/activites"
            className="mt-6 inline-block text-sm font-medium text-dusk-900 underline decoration-terracotta decoration-2 underline-offset-4 hover:text-terracotta"
          >
            Toutes les activités en Balagne : mer, randonnées, villages et musées →
          </Link>
        )}
      </div>

      {/* Où séjourner */}
      {stays.length > 0 && (
        <section className="relative overflow-hidden bg-dusk-900 py-20 text-whitewash">
          <CoastlineTrace className="absolute inset-x-0 top-0 h-16 w-full text-stone-400/20" />
          <div className="mx-auto max-w-6xl space-y-16 px-6">
            {stays.map(({ location, note, cta }, i) => (
              <div key={location.slug} className="grid items-center gap-10 lg:grid-cols-2">
                <div>
                  {i === 0 && (
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-stone-200">
                      {guide.stayTitle}
                    </p>
                  )}
                  <h2 className="mt-3 font-display text-3xl sm:text-4xl">{location.name}</h2>
                  <p className="mt-4 text-whitewash/80">{location.shortDescription}</p>
                  <p className="mt-3 text-whitewash/80">{note}</p>
                  <Link
                    href={`/locations/${location.slug}`}
                    className="mt-8 inline-block rounded-full bg-terracotta px-7 py-3 text-sm font-medium text-whitewash transition-colors hover:bg-terracotta-dark"
                  >
                    {cta}
                  </Link>
                </div>
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${
                    i % 2 === 1 ? "lg:order-first" : ""
                  }`}
                >
                  <Image
                    src={location.coverImage}
                    alt={getImageAlt(location.coverImage, location.name)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 576px"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
