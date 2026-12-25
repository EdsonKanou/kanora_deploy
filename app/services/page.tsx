import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { CtaSection, ProcessSection } from "@/components/sections/HomeSections";
import { Button, PageHero } from "@/components/ui/index";

export const metadata: Metadata = {
  title: "Services",
  description: "Branding et création, sites web et produits digitaux, assistants IA et automatisation.",
};

const serviceDetails = [
  {
    id: "branding",
    title: "Branding & Création",
    description:
      "Votre identité visuelle est la première impression que vous laissez. Nous la construisons pour inspirer, rassurer et convertir — avec précision et un sens aigu de l'esthétique.",
    deliverables: [
      "Identité visuelle complète",
      "Logo & déclinaisons",
      "Kit réseaux sociaux",
      "Brand guidelines",
      "Branding événementiel",
      "Direction artistique",
    ],
  },
  {
    id: "web",
    title: "Web & Digital",
    description:
      "Des sites web qui ne se contentent pas d'exister — ils performent. Chaque pixel est pensé pour guider, convaincre et convertir vos visiteurs en clients.",
    deliverables: [
      "Sites vitrine & corporate",
      "Landing pages haute conversion",
      "Applications web & SaaS",
      "UI/UX design & prototypes",
      "Optimisation mobile & SEO",
      "Animations & interactions",
    ],
  },
  {
    id: "ia",
    title: "IA & Automation",
    description:
      "L'intelligence artificielle devient un avantage concurrentiel. Nous déployons des solutions IA sur mesure qui automatisent et amplifient vos opérations.",
    deliverables: [
      "Assistants IA custom",
      "Chatbots WhatsApp",
      "Automatisation business",
      "Dashboards intelligents",
      "Intégrations API IA",
      "Formation & accompagnement",
    ],
  },
];

/* Illustrations des trois métiers */

function BrandingVisual() {
  return (
    <div className="grid h-full grid-cols-2 gap-4 bg-sun p-6 md:p-10">
      {["/projects/Vision3.jpg", "/projects/Vision4.jpg"].map((src, i) => (
        <Image
          key={src}
          src={src}
          alt="Visuel de la ligne graphique Vision Cargo"
          width={800}
          height={800}
          sizes="(min-width: 1024px) 25vw, 45vw"
          className={`aspect-[4/5] w-full rounded-lg object-cover ${i ? "self-end" : "self-start"}`}
        />
      ))}
    </div>
  );
}

function WebVisual() {
  return (
    <div aria-hidden className="relative h-full overflow-hidden bg-brand p-6 pb-0 md:p-10 md:pb-0">
      <div className="h-full overflow-hidden rounded-t-xl bg-white text-night">
        <div className="flex gap-1.5 border-b border-black/10 p-3">
          {[0, 1, 2].map((d) => <span key={d} className="size-2.5 rounded-full bg-night/25" />)}
        </div>
        <div className="p-6 md:p-8">
          <p className="font-display text-3xl leading-none font-bold tracking-tight md:text-4xl">Votre site, prêt à convaincre.</p>
          <span className="mt-5 inline-block rounded-full bg-brand px-4 py-2 text-sm text-white">Prendre contact</span>
          <div className="mt-7 grid grid-cols-3 gap-3">
            <span className="aspect-[3/4] rounded-lg bg-sun" />
            <span className="aspect-[3/4] rounded-lg bg-[#cfc8ff]" />
            <span className="aspect-[3/4] rounded-lg bg-night" />
          </div>
        </div>
      </div>
      <div className="absolute right-4 bottom-0 w-28 rounded-t-2xl border-4 border-b-0 border-night bg-white p-3 text-night md:right-6 md:w-36">
        <p className="font-display text-xs leading-tight font-bold md:text-base">Votre site, prêt à convaincre.</p>
        <span className="mt-3 block h-5 rounded-full bg-brand" />
        <span className="mt-3 block h-24 rounded-t-lg bg-sun" />
      </div>
    </div>
  );
}

function AiVisual() {
  const bubble = "max-w-[85%] rounded-2xl px-4 py-3";
  return (
    <div className="flex h-full flex-col justify-center gap-3 bg-night p-6 text-white md:p-10">
      <p className={`${bubble} self-end rounded-br-sm bg-brand`}>Bonjour, livrez-vous à Douala ?</p>
      <p className={`${bubble} self-start rounded-bl-sm bg-white text-night`}>
        Bonjour ! Oui, sous 48 h. Voulez-vous une estimation du prix ?
      </p>
      <p className={`${bubble} self-end rounded-br-sm bg-brand`}>Oui, pour un colis de 12 kg.</p>
      <p className={`${bubble} self-start rounded-bl-sm bg-white text-night`}>
        C&apos;est noté. Je prépare le devis et je préviens l&apos;équipe.
      </p>
      <p className="mt-3 text-sm text-white/70">Exemple de conversation avec un assistant IA</p>
    </div>
  );
}

const visuals: Record<string, React.ReactNode> = {
  branding: <BrandingVisual />,
  web: <WebVisual />,
  ia: <AiVisual />,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Branding, web et IA, sur mesure">
        Trois expertises complémentaires pour construire, lancer et faire grandir votre
        présence digitale.
      </PageHero>

      {serviceDetails.map((s, i) => (
        <section key={s.id} id={s.id} className="grid border-b border-line lg:grid-cols-2">
          <div className={`min-h-[24rem] lg:min-h-[38rem] ${i % 2 ? "lg:order-2" : ""}`}>{visuals[s.id]}</div>
          <div className="flex flex-col justify-center px-[clamp(1.25rem,5vw,4rem)] py-14 lg:py-20">
            <h2 className="title-lg">{s.title}</h2>
            <p className="mt-5 max-w-[36rem] text-lg">{s.description}</p>
            <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {s.deliverables.map((d) => (
                <li key={d} className="flex gap-3">
                  <Check aria-hidden size={20} className="mt-1 shrink-0 text-link" />
                  {d}
                </li>
              ))}
            </ul>
            <Button href="/contact" className="mt-9 self-start">Demander un devis</Button>
          </div>
        </section>
      ))}

      <ProcessSection />
      <CtaSection />
    </>
  );
}
