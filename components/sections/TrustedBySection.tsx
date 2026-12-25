import Image from "next/image";
import { TRUSTED_BY } from "@/data/content";

export default function TrustedBySection() {
  return (
    <section className="bg-sun text-night">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl md:text-3xl">Ils nous font confiance</h2>
        <ul className="grid grid-cols-3 gap-3 md:gap-5">
          {TRUSTED_BY.map((c) => (
            <li key={c.name} className="relative h-24 overflow-hidden rounded-xl bg-white md:h-28 md:w-44">
              <Image src={c.logo} alt={c.name} fill sizes="180px" className="object-contain p-2" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
