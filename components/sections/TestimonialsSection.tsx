import Image from "next/image";
import { SHOW_TESTIMONIALS, TESTIMONIALS } from "@/data/content";

export default function TestimonialsSection() {
  if (!SHOW_TESTIMONIALS) return null;

  return (
    <section className="band">
      <div className="wrap">
        <h2 className="title-lg mb-12">Ce que disent nos clients</h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col justify-between gap-8 rounded-2xl bg-surface p-8">
                <blockquote className="text-lg">« {t.quote} »</blockquote>
                <figcaption className="flex items-center gap-4">
                  {t.photo && (
                    <Image src={t.photo} alt="" width={96} height={96} className="size-12 rounded-full object-cover" />
                  )}
                  <span>
                    <strong className="block">{t.name}</strong>
                    <span className="text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
