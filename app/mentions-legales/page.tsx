import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Mentions légales",
  ...pageMetadata({
    title: "Mentions légales — Tignoso",
    description:
      "Mentions légales de tignoso.com : éditeur du site, directeur de la publication, hébergement, propriété intellectuelle et données personnelles.",
    path: "/mentions-legales",
  }),
};

export default function MentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="font-display text-3xl text-dusk-900">Mentions légales</h1>
      <div className="mt-10 space-y-10 text-sm leading-relaxed text-dusk-700">
        <section>
          <h2 className="font-display text-xl text-dusk-900">Éditeur du site</h2>
          <p className="mt-3">
            SARL SAVIEZZA BUSINESS
            <br />
            Société à responsabilité limitée au capital de 2 227 156,00 €
            <br />
            Immatriculée au RCS de Pontoise sous le numéro 753 315 159
            <br />
            N° de TVA intracommunautaire : FR10753315159
            <br />
            Siège social : 12 rue Bergeret, 95290 L&apos;Isle-Adam, France
            <br />
            Téléphone : +33 6 86 91 46 62
            <br />
            Email : contact@tignoso.com
            <br />
            Numéro de déclaration en mairie (meublé de tourisme) : WUQ93HTL
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl text-dusk-900">
            Directeur de la publication
          </h2>
          <p className="mt-3">Bruno Bee, gérant</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-dusk-900">Hébergement</h2>
          <p className="mt-3">
            Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133,
            Covina, CA 91723, États-Unis (
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-terracotta decoration-2 underline-offset-2 hover:text-terracotta"
            >
              vercel.com
            </a>
            ).
          </p>
          <p className="mt-3">
            Les données de gestion des réservations sont hébergées par
            Supabase, dans l&apos;Union européenne (Irlande) (
            <a
              href="https://supabase.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-terracotta decoration-2 underline-offset-2 hover:text-terracotta"
            >
              supabase.com
            </a>
            ).
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl text-dusk-900">
            Propriété intellectuelle
          </h2>
          <p className="mt-3">
            L&apos;ensemble des contenus de ce site (textes, photographies,
            logos, vidéos) est la propriété exclusive de SARL SAVIEZZA
            BUSINESS, sauf mention contraire. Toute reproduction,
            représentation ou diffusion, totale ou partielle, sans
            autorisation écrite préalable est interdite.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl text-dusk-900">
            Données personnelles
          </h2>
          <p className="mt-3">
            Les informations recueillies lors d&apos;une réservation ou d&apos;une
            prise de contact sont traitées conformément au Règlement général
            sur la protection des données (RGPD). Pour en savoir plus et
            exercer vos droits, consultez notre{" "}
            <a
              href="/confidentialite"
              className="underline decoration-terracotta decoration-2 underline-offset-2 hover:text-terracotta"
            >
              Politique de confidentialité
            </a>
            , ou écrivez à contact@tignoso.com.
          </p>
        </section>
      </div>
    </div>
  );
}
