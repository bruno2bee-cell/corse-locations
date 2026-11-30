import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CoastlineTrace } from "@/components/CoastlineTrace";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  ...pageMetadata({
    title: "Contact — Tignoso",
    description:
      "Contactez-nous pour louer la villa avec piscine de Monticello ou l'appartement avec jacuzzi de L'Île-Rousse : disponibilités, tarifs, réservation directe.",
    path: "/contact",
  }),
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">Contact</p>
      <h1 className="mt-3 font-display text-4xl text-dusk-900">Parlons de votre séjour</h1>
      <p className="mt-4 max-w-lg text-dusk-700">
        Question sur une location, une date, un accès... nous répondons
        généralement sous 24h.
      </p>

      <CoastlineTrace className="mt-8 h-8 w-48 text-terracotta/40" />

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_320px]">
        <div>
          <ContactForm />
          <p className="mt-4 text-xs text-dusk-500">
            Vos données sont utilisées uniquement pour répondre à votre
            demande. En savoir plus :{" "}
            <Link
              href="/confidentialite"
              className="underline decoration-terracotta decoration-2 underline-offset-2 hover:text-terracotta"
            >
              Politique de confidentialité
            </Link>
            .
          </p>
        </div>

        <aside className="space-y-6 text-sm text-dusk-700">
          <div>
            <h2 className="font-display text-lg text-dusk-900">Coordonnées</h2>
            <p className="mt-2">
 <a href="mailto:contact@tignoso.com" className="hover:text-terracotta transition-colors">
  contact@tignoso.com
</a>
</p>
<p>
  <a href="tel:+33686914662" className="hover:text-terracotta transition-colors">
    +33 6 86 91 46 62
  </a>
</p>
          </div>
        <div>
  <h2 className="font-display text-lg text-dusk-900">Réseaux</h2>
  <p className="mt-2 space-y-1">
    <span className="block">
      Facebook : <a href="https://www.facebook.com/ISULAROSSABELLAVISTA?locale=fr_FR" target="_blank" rel="noopener noreferrer" className="hover:text-terracotta transition-colors">IsulaRossaBellavista</a> · <a href="https://www.facebook.com/profile.php?id=100087383082515&locale=fr_FR" target="_blank" rel="noopener noreferrer" className="hover:text-terracotta transition-colors">A Casa Tignoso</a>
    </span>
    <span className="block">
      Instagram : <a href="https://www.instagram.com/isularossabellavista" target="_blank" rel="noopener noreferrer" className="hover:text-terracotta transition-colors">@isularossabellavista</a> · <a href="https://www.instagram.com/tignoso4" target="_blank" rel="noopener noreferrer" className="hover:text-terracotta transition-colors">@tignoso4</a>
    </span>
  </p>
</div>
          <div>
            <h2 className="font-display text-lg text-dusk-900">Réservation directe</h2>
            <p className="mt-2">
              Pour réserver, passez par nos annonces Airbnb / Booking
              (liens sur chaque page location) ou écrivez-nous ici pour une
              réservation en direct.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
