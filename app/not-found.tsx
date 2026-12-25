import { Button } from "@/components/ui/index";

export default function NotFound() {
  return (
    <section className="bg-brand text-white">
      <div className="wrap flex min-h-[70svh] flex-col items-start justify-center py-20">
        <h1 className="title-xl">Cette page n&apos;existe pas</h1>
        <p className="mt-6 text-lg">Le lien est peut-être ancien ou mal recopié.</p>
        <Button href="/" variant="sun" className="mt-8">Revenir à l&apos;accueil</Button>
      </div>
    </section>
  );
}
