import Image from "next/image";
import { Button } from "@/components/ui/index";

const posters = [
  { src: "/projects/Camer1.jpg", alt: "Affiche réalisée pour Camer'Tech Europe", tilt: "-9deg", place: "left-0 top-[16%] z-10 w-[52%]" },
  { src: "/projects/Maillot.jpg", alt: "Affiche réalisée pour la vente de maillots du Cameroun", tilt: "8deg", place: "right-0 top-0 w-[54%]" },
  { src: "/projects/Vision1.jpg", alt: "Visuel réalisé pour Vision Cargo", tilt: "-2deg", place: "left-[25%] top-[43%] z-20 w-[56%]" },
];

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-brand text-white">
      <div className="wrap grid items-center gap-12 pt-12 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.25fr_1fr] lg:gap-10 lg:pt-0">
        <div className="lg:py-20">
          <h1 className="title-xl">Des marques qu’on remarque.</h1>
          <p className="mt-7 max-w-[34rem] text-lg text-white/90 md:text-xl">
            KANORA est un studio digital entre Paris et Yaoundé. Nous créons des identités
            visuelles, des sites web et des outils IA pour les entreprises, les startups
            et les événements.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/contact" variant="sun">Démarrer un projet</Button>
            <Button href="/portfolio" variant="outline">Voir nos réalisations</Button>
          </div>
        </div>

        <div className="relative mx-auto -mb-[14%] aspect-square w-full max-w-[42rem] lg:mb-0">
          {posters.map((p, i) => (
            <div
              key={p.src}
              className={`poster absolute ${p.place}`}
              style={{ "--tilt": p.tilt, animationDelay: `${i * 0.12}s` } as React.CSSProperties}
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={1080}
                height={1080}
                loading="eager"
                sizes="(min-width: 1024px) 26vw, 56vw"
                className="aspect-square w-full rounded-lg object-cover shadow-[0_24px_50px_rgba(20,10,80,0.45)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
