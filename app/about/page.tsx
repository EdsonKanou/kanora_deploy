import type { Metadata } from "next";
import { CtaSection } from "@/components/sections/HomeSections";
import { PageHero } from "@/components/ui/index";

export const metadata: Metadata = {
  title: "À propos",
  description: "La vision, la mission et les valeurs de KANORA, studio digital entre Paris et Yaoundé.",
};

const cards = [
  {
    title: "Notre vision",
    body: "Devenir le studio digital de référence pour les marques ambitieuses d'Afrique et du monde, avec des expériences au niveau des meilleures productions et une sensibilité culturelle unique.",
    color: "bg-sun text-night",
  },
  {
    title: "Notre mission",
    body: "Transformer la vision de nos clients en réalité digitale. Chaque projet est l'occasion de dépasser les attentes et de soutenir leur croissance.",
    color: "bg-brand text-white",
  },
  {
    title: "Notre philosophie",
    body: "Le beau est une stratégie. Chaque pixel, chaque mot et chaque interaction peut faire la différence entre une marque oubliable et une marque inoubliable.",
    color: "bg-night text-white",
  },
];

const values = [
  { title: "Excellence", desc: "Chaque livrable doit être notre meilleur travail à ce jour." },
  { title: "Innovation", desc: "Toujours à la frontière des outils, des tendances et des possibles." },
  { title: "Impact", desc: "Nous mesurons notre succès aux résultats de nos clients." },
  { title: "Intégrité", desc: "Transparence, honnêteté et respect à chaque étape du projet." },
  { title: "Ambition", desc: "Viser l'international et dépasser les standards locaux, toujours." },
  { title: "Réactivité", desc: "Disponibles, rapides et proactifs dans chaque collaboration." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="Un studio, deux continents">
        KANORA est né d&apos;une conviction : les marques africaines et internationales
        méritent une présence digitale au niveau des meilleures agences mondiales.
      </PageHero>

      <section className="grid lg:grid-cols-3">
        {cards.map((c) => (
          <div key={c.title} className={`px-[clamp(1.25rem,5vw,4rem)] py-14 lg:min-h-[28rem] lg:px-12 lg:py-20 ${c.color}`}>
            <h2 className="text-3xl md:text-4xl">{c.title}</h2>
            <p className="mt-6 max-w-[34rem] text-lg">{c.body}</p>
          </div>
        ))}
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="title-lg mb-12">Ce qui nous distingue</h2>
          <dl className="grid gap-x-12 md:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="grid gap-1 border-t border-line py-7 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-display text-2xl font-bold tracking-tight">{v.title}</dt>
                <dd className="text-lg text-muted">{v.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
