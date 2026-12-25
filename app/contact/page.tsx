import type { Metadata } from "next";
import ContactForm from "@/components/sections/ContactForm";
import { PageHero } from "@/components/ui/index";
import { SITE } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Décrivez votre projet à KANORA par WhatsApp ou par email. Réponse sous 24 h ouvrées.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Parlons de votre projet">
        Un brief complet ou une simple idée : décrivez-nous votre projet, nous répondons
        sous 24 h ouvrées.
      </PageHero>

      <section className="band">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="text-3xl">En direct</h2>
            <dl className="mt-6">
              <div className="border-t border-line py-5">
                <dt className="text-muted">Email</dt>
                <dd><a href={`mailto:${SITE.email}`} className="text-xl font-medium break-words text-link underline underline-offset-4">{SITE.email}</a></dd>
              </div>
              <div className="border-t border-line py-5">
                <dt className="text-muted">WhatsApp</dt>
                <dd><a href={`https://wa.me/${SITE.whatsapp}`} className="text-xl font-medium text-link underline underline-offset-4">{SITE.whatsappLabel}</a></dd>
              </div>
              <div className="border-y border-line py-5">
                <dt className="text-muted">Présence</dt>
                <dd className="text-xl font-medium">{SITE.places}</dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
