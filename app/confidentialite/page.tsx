import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  ...pageMetadata({
    title: "Politique de confidentialité — Tignoso",
    description:
      "Politique de confidentialité de tignoso.com : données collectées, finalités, destinataires, durée de conservation, vos droits et cookies.",
    path: "/confidentialite",
  }),
};

export default function ConfidentialitePage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="font-display text-3xl text-dusk-900">
        Politique de confidentialité
      </h1>
      <div className="mt-10 space-y-10 text-sm leading-relaxed text-dusk-700">
        <section>
          <h2 className="font-display text-xl text-dusk-900">
            Qui traite vos données ?
          </h2>
          <p className="mt-3">
            SARL SAVIEZZA BUSINESS, 12 rue Bergeret, 95290 L&apos;Isle-Adam,
            loueur des logements « Casa Tignoso » (Monticello) et «
            IsulaRossa Bellavista » (L&apos;Île-Rousse).
          </p>
          <p className="mt-3">
            Contact : contact@tignoso.com — Courrier : SARL SAVIEZZA
            BUSINESS, Villa Tignoso, 89 Strada di a Murza, lieu-dit
            Castelaccio, 20220 Monticello.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl text-dusk-900">
            Quelles données collectons-nous ?
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              Formulaire de contact : votre nom, votre email et les
              informations que vous saisissez volontairement.
            </li>
            <li>
              Réservations : identité (nom, prénom), coordonnées (email,
              téléphone, pays, langue), informations de séjour (logement,
              dates, nombre de voyageurs, montant), échanges avec nous, et
              vos choix concernant nos offres (accord, désinscription).
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl text-dusk-900">
            Pourquoi, et sur quelle base légale ?
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              Répondre à votre demande de contact : notre intérêt légitime.
            </li>
            <li>
              Gérer votre réservation et votre séjour (informations
              d&apos;arrivée, accueil, assistance) : l&apos;exécution du
              contrat de location.
            </li>
            <li>Tenir notre comptabilité : une obligation légale.</li>
            <li>
              Vous adresser nos offres pour des séjours similaires (email,
              SMS, WhatsApp) : notre intérêt légitime en tant que client
              existant (article L34-5 du Code des postes et des
              communications électroniques), ou votre consentement. Vous
              pouvez vous y opposer à tout moment, gratuitement, via le lien
              présent dans chaque message, en répondant STOP à un SMS, ou en
              nous écrivant.
            </li>
            <li>Sécuriser nos outils (journal des accès) : notre intérêt légitime.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl text-dusk-900">
            Qui a accès à vos données ?
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Le gérant de la société.</li>
            <li>
              Notre conciergerie, uniquement pour l&apos;accueil des
              voyageurs, et seulement pour les séjours en cours ou à venir.
              Elle est liée par un engagement de confidentialité.
            </li>
            <li>
              Nos prestataires techniques, qui agissent uniquement sur nos
              instructions : Supabase (base de données hébergée dans
              l&apos;Union européenne, en Irlande), Vercel (hébergement du
              site et de l&apos;application), Resend (envoi d&apos;emails),
              Brevo (envoi de SMS, France), et WhatsApp (Meta) si vous
              échangez avec nous par WhatsApp.
            </li>
          </ul>
          <p className="mt-3">
            Certains de ces prestataires sont établis aux États-Unis. Les
            transferts sont alors encadrés par le cadre de protection des
            données UE–États-Unis (Data Privacy Framework) et/ou par les
            clauses contractuelles types de la Commission européenne.
          </p>
          <p className="mt-3">
            Si vous avez réservé via une plateforme (Airbnb, Booking.com,
            Abritel, Interhome), celle-ci est responsable de ses propres
            traitements : consultez sa politique de confidentialité.
          </p>
          <p className="mt-3">Nous ne vendons jamais vos données.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-dusk-900">
            Combien de temps les conservons-nous ?
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Formulaire de contact : 36 mois, puis suppression.</li>
            <li>
              Données de réservation : pendant la relation, puis 3 ans après
              votre dernier séjour ou dernier contact. Au-delà, vos
              coordonnées sont effacées (anonymisation).
            </li>
            <li>Pièces comptables : 10 ans (obligation légale).</li>
            <li>
              Après une désinscription, nous conservons uniquement
              l&apos;information de votre opposition, afin de la respecter.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl text-dusk-900">Vos droits</h2>
          <p className="mt-3">
            Vous disposez d&apos;un droit d&apos;accès, de rectification,
            d&apos;effacement, de limitation, d&apos;opposition (notamment à
            la prospection, à tout moment) et de portabilité de vos données.
            Vous pouvez aussi définir des directives sur leur sort après
            votre décès.
          </p>
          <p className="mt-3">
            Pour exercer ces droits, écrivez à contact@tignoso.com. Nous
            vous répondrons dans un délai d&apos;un mois.
          </p>
          <p className="mt-3">
            Si vous estimez que vos droits ne sont pas respectés, vous
            pouvez introduire une réclamation auprès de la{" "}
            <a
              href="https://www.cnil.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-terracotta decoration-2 underline-offset-2 hover:text-terracotta"
            >
              CNIL
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl text-dusk-900">Cookies</h2>
          <p className="mt-3">
            Ce site ne dépose aucun cookie de suivi publicitaire ni de
            mesure d&apos;audience. Seuls des cookies strictement
            nécessaires à son fonctionnement peuvent être utilisés ; ils ne
            nécessitent pas votre consentement.
          </p>
        </section>

        <p className="text-xs text-dusk-500">
          Dernière mise à jour : 27 novembre 2026
        </p>
      </div>
    </div>
  );
}
