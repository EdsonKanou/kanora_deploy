import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/content";

export default function ServicesSection() {
  return (
    <section className="band bg-surface">
      <div className="wrap">
        <h2 className="title-lg mb-12 max-w-[18ch]">Trois métiers, une seule équipe</h2>
        <ul className="border-t border-line">
          {SERVICES.map((s) => (
            <li key={s.id} className="border-b border-line">
              <Link
                href={s.href}
                className="group grid gap-4 py-9 transition-[background-color,color,padding] duration-300 hover:bg-brand hover:text-white md:grid-cols-[1.1fr_1.3fr_auto] md:items-center md:gap-10 md:hover:px-8"
              >
                <h3 className="text-3xl md:text-4xl">{s.title}</h3>
                <div>
                  <p className="max-w-[36rem] text-lg">{s.description}</p>
                  <p className="mt-2 text-muted group-hover:text-white/85">{s.tags.join(", ")}</p>
                </div>
                <ArrowRight aria-hidden size={36} className="hidden md:block" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
