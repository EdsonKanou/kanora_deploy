"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/content";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/index";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-brand text-white">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" onClick={close} className="font-display text-2xl font-extrabold tracking-tight">
          KANORA
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="block py-3 decoration-sun decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button href="/contact" variant="sun" className="hidden min-h-11 py-2 sm:inline-flex">
            Démarrer un projet
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/15 lg:hidden"
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Menu mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-brand lg:hidden"
      >
        <ul className="wrap flex flex-col pt-6 pb-12">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="border-b border-white/25">
              <Link
                href={link.href}
                onClick={close}
                aria-current={pathname === link.href ? "page" : undefined}
                className="block py-5 font-display text-4xl font-bold tracking-tight aria-[current=page]:text-sun"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
