import Image from "next/image";
import Link from "next/link";
import { PROJECTS, type Project } from "@/data/content";
import { Button } from "@/components/ui/index";

function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const images = wide ? project.images.slice(0, 2) : project.images.slice(0, 1);

  return (
    <Link href={`/portfolio#${project.id}`} className={`reveal group block ${wide ? "md:col-span-3" : ""}`}>
      <div className={`grid gap-3 overflow-hidden rounded-2xl ${wide ? "grid-cols-2 md:gap-6" : ""}`}>
        {images.map((img) => (
          <div key={img.src} className="aspect-square overflow-hidden rounded-2xl bg-surface">
            <Image
              src={img.src}
              alt={img.alt}
              width={1080}
              height={1080}
              sizes={wide ? "(min-width: 1344px) 600px, 50vw" : "(min-width: 768px) 33vw, 100vw"}
              className="size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
            />
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-2xl decoration-2 underline-offset-4 group-hover:underline">{project.name}</h3>
        <p className="text-muted">{project.category}</p>
      </div>
    </Link>
  );
}

export default function PortfolioSection() {
  const [first, ...rest] = PROJECTS;

  return (
    <section className="band">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="title-lg max-w-[14ch]">Réalisations sélectionnées</h2>
          <Button href="/portfolio">Tout le portfolio</Button>
        </div>
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-3">
          <ProjectCard project={first} wide />
          {rest.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  );
}
