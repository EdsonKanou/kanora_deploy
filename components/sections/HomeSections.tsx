import { PROCESS_STEPS, SITE, WHY_POINTS } from "@/data/content";
import { Button } from "@/components/ui/index";

export function WhySection() {
  return (
    <section className="band bg-night text-white">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <h2 className="title-xl lg:sticky lg:top-32 lg:self-start">L&apos;ambition comme standard</h2>
        <ul>
          {WHY_POINTS.map((p) => (
            <li key={p.title} className="border-t border-white/25 py-7">
              <h3 className="text-2xl">{p.title}</h3>
              <p className="mt-2 max-w-[38rem] text-lg text-white/80">{p.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="band">
      <div className="wrap">
        <h2 className="title-lg mb-14">Du concept au lancement</h2>
        <ol className="grid md:grid-cols-5">
          {PROCESS_STEPS.map((s) => (
            <li
              key={s.num}
              className="relative border-l-4 border-brand pb-9 pl-7 last:pb-0 md:border-t-4 md:border-l-0 md:pt-8 md:pr-6 md:pb-0 md:pl-0"
            >
              <span aria-hidden className="absolute top-0 -left-3 size-5 rounded-full bg-brand ring-4 ring-ground md:-top-3 md:left-0" />
              <h3 className="text-xl">{s.title}</h3>
              <p className="mt-2 text-muted">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="bg-sun text-night">
      <div className="wrap band grid items-end gap-10 lg:grid-cols-[1.6fr_1fr]">
        <h2 className="title-xl">Un projet en tête&nbsp;? Parlons-en.</h2>
        <div>
          <p className="max-w-[30rem] text-lg">
            Un brief complet ou une simple idée suffit. Réponse sous 24 h ouvrées.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/contact" variant="night">Décrire mon projet</Button>
            <Button href={`https://wa.me/${SITE.whatsapp}`} variant="outline">Écrire sur WhatsApp</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
