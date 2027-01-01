"use client";

import { useEffect, useState } from "react";

/** Dernier jour d'affichage (inclus), au format AAAA-MM-JJ. */
const FIN_AFFICHAGE = "2027-04-30";
/** Durée totale de l'animation, en millisecondes. */
const DUREE = 4000;

const COULEURS = ["#f5c451", "#e8a0b4", "#8ec5ff", "#ffffff", "#f2d38a"];

type Petale = { gauche: number; delai: number; duree: number; taille: number; couleur: string; derive: number };

/** Animation de vœux jouée une fois par visite, sans bloquer la page. */
export function BonneAnnee() {
  const [petales, setPetales] = useState<Petale[] | null>(null);
  const [annee, setAnnee] = useState(0);

  useEffect(() => {
    const maintenant = new Date();
    if (maintenant > new Date(`${FIN_AFFICHAGE}T23:59:59`)) return;
    try {
      if (sessionStorage.getItem("bonne-annee-vue")) return;
      sessionStorage.setItem("bonne-annee-vue", "1");
    } catch {
      // Stockage indisponible (navigation privée stricte) : on joue l'animation quand même.
    }

    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAnnee(maintenant.getFullYear());
    setPetales(
      reduit
        ? []
        : Array.from({ length: 36 }, () => ({
            gauche: Math.random() * 100,
            delai: Math.random() * 1.2,
            duree: 2.2 + Math.random() * 1.6,
            taille: 8 + Math.random() * 10,
            couleur: COULEURS[Math.floor(Math.random() * COULEURS.length)],
            derive: (Math.random() - 0.5) * 160,
          }))
    );
    const minuteur = window.setTimeout(() => setPetales(null), DUREE);
    return () => window.clearTimeout(minuteur);
  }, []);

  if (!petales) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden="true">
      {petales.map((p, i) => (
        <span
          key={i}
          className="petale absolute top-0 block rounded-[60%_0_60%_0]"
          style={
            {
              left: `${p.gauche}%`,
              width: p.taille,
              height: p.taille * 1.3,
              background: p.couleur,
              animationDelay: `${p.delai}s`,
              animationDuration: `${p.duree}s`,
              "--derive": `${p.derive}px`,
            } as React.CSSProperties
          }
        />
      ))}
      <div className="voeux absolute inset-0 flex items-center justify-center px-4">
        <p className="rounded-2xl bg-[#0f4c81]/90 px-8 py-6 text-center text-white shadow-2xl backdrop-blur-sm">
          <span className="block text-3xl font-bold tracking-tight sm:text-5xl">Bonne année {annee}</span>
          <span className="mt-2 block text-base text-white/80 sm:text-lg">Happy New Year</span>
        </p>
      </div>
    </div>
  );
}
