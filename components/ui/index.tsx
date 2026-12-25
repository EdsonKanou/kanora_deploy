import Link from "next/link";
import { cn } from "@/lib/utils";

const buttonStyles = {
  sun: "bg-sun text-night hover:bg-white",
  brand: "bg-brand text-white hover:bg-brand-deep",
  night: "bg-night text-white hover:bg-brand",
  outline: "border-2 border-current hover:bg-white hover:text-night",
};

export function Button({
  href,
  variant = "brand",
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof buttonStyles;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 font-medium transition-colors",
        buttonStyles[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}

export function PageHero({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-brand text-white">
      <div className="wrap grid items-end gap-8 pt-16 pb-16 md:pt-28 md:pb-24 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
        <h1 className="title-xl">{title}</h1>
        <p className="max-w-[34rem] text-lg text-white/90">{children}</p>
      </div>
    </section>
  );
}
