"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ModeToggle } from "./mode-toggle";

const liens = [
  { href: "/#experience", label: "Expérience" },
  { href: "/#applications", label: "Applications" },
  { href: "/#certificats", label: "Certificats" },
  { href: "/#contact", label: "Contact" },
];

export default function Navigation() {
  const [ouvert, setOuvert] = useState(false);

  useEffect(() => {
    if (!ouvert) return;
    const fermer = (e: KeyboardEvent) => e.key === "Escape" && setOuvert(false);
    window.addEventListener("keydown", fermer);
    return () => window.removeEventListener("keydown", fermer);
  }, [ouvert]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <nav className="container flex h-16 items-center justify-between" aria-label="Navigation principale">
        <Link href="/" className="text-lg font-semibold tracking-tight text-foreground">
          Ibrahima LY
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {liens.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {lien.label}
            </Link>
          ))}
          <ModeToggle />
        </div>

        <div className="flex items-center md:hidden">
          <ModeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground hover:bg-muted"
            onClick={() => setOuvert((v) => !v)}
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {ouvert ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </nav>

      {ouvert && (
        <div id="menu-mobile" className="border-t bg-background md:hidden">
          <ul className="container flex flex-col py-2">
            {liens.map((lien) => (
              <li key={lien.href}>
                <Link
                  href={lien.href}
                  onClick={() => setOuvert(false)}
                  className="block rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-muted"
                >
                  {lien.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
