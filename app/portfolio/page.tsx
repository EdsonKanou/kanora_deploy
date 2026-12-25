import type { Metadata } from "next";
import Image from "next/image";
import { CtaSection } from "@/components/sections/HomeSections";
import { PageHero } from "@/components/ui/index";
import { PROJECTS } from "@/data/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Les réalisations de KANORA : Vision Cargo, Camer'Tech Europe, AS International et maillots des Lions.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero title="Le travail parle en premier">
        Campagnes, affiches et visuels de marque réalisés pour des entreprises et des
        associations, en Europe et au Cameroun.
      </PageHero>

      {PROJECTS.map((p, i) => {
        const single = p.images.length === 1;
        return (
          <section key={p.id} id={p.id} className={`band ${i % 2 ? "bg-surface" : ""}`}>
            <div className={`wrap grid gap-10 ${single ? "items-center lg:grid-cols-2 lg:gap-16" : ""}`}>
              <div className={single ? (i % 2 ? "lg:order-2" : "") : "grid gap-4 lg:grid-cols-2 lg:gap-16"}>
                <h2 className="title-lg">{p.name}</h2>
                <div className={single ? "mt-5" : ""}>
                  <p className="font-medium text-link">{p.category}</p>
                  <p className="mt-2 max-w-[36rem] text-lg">{p.description}</p>
                  <p className="mt-3 text-muted">{p.tags.join(", ")}</p>
                </div>
              </div>
              <div className={single ? "" : "grid gap-4 sm:grid-cols-2 md:gap-6"}>
                {p.images.map((img) => (
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    width={1280}
                    height={1280}
                    sizes="(min-width: 1344px) 620px, (min-width: 640px) 50vw, 100vw"
                    className="reveal aspect-square w-full rounded-2xl object-cover"
                  />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <CtaSection />
    </>
  );
}
