"use client";

import type { Certificat } from "@/lib/portfolio";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const boutonVisionneuse =
  "inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20";

export function CertificatsGalerie({ certificats }: { certificats: Certificat[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const cert = index === null ? null : certificats[index];

  const fermer = () => dialogRef.current?.close();
  const decaler = (pas: number) =>
    setIndex((i) => (i === null ? i : (i + pas + certificats.length) % certificats.length));

  // Ouverture après le rendu du contenu, pour que le focus aille sur « Fermer ».
  useEffect(() => {
    const dialog = dialogRef.current;
    if (index !== null && dialog && !dialog.open) dialog.showModal();
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const clavier = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") decaler(1);
      if (e.key === "ArrowLeft") decaler(-1);
    };
    window.addEventListener("keydown", clavier);
    return () => window.removeEventListener("keydown", clavier);
  });

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certificats.map((c, i) => (
          <li key={c.fichier}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-haspopup="dialog"
              className="group flex h-full w-full flex-col overflow-hidden rounded-lg border bg-card text-left transition-shadow hover:shadow-md"
            >
              <Image
                src={`/certificates/thumbs/${c.fichier}.webp`}
                alt=""
                width={800}
                height={560}
                sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                className="aspect-[10/7] w-full border-b bg-white object-cover object-top transition-opacity group-hover:opacity-90"
              />
              <span className="flex flex-1 flex-col p-4">
                <span className="font-semibold leading-snug group-hover:text-primary">{c.titre}</span>
                <span className="mt-1 text-sm text-muted-foreground">
                  {c.organisme} · {c.date}
                </span>
                <span className="sr-only"> — agrandir</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={cert ? `Certificat : ${cert.titre}` : "Certificat"}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && fermer()}
        className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-black/85"
      >
        {cert && (
          <div
            className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8"
            onClick={(e) => e.target === e.currentTarget && fermer()}
          >
            <div className="flex w-full max-w-5xl items-center justify-between gap-4 text-white">
              <p className="min-w-0">
                <span className="block truncate font-semibold">{cert.titre}</span>
                <span className="text-sm text-white/70">
                  {cert.organisme} · {cert.date} — {index! + 1} / {certificats.length}
                </span>
              </p>
              <button type="button" onClick={fermer} className={boutonVisionneuse} aria-label="Fermer" autoFocus>
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            {/* Image déjà optimisée (WebP 1600 px), chargée seulement à l'ouverture. */}
            <img
              key={cert.fichier}
              src={`/certificates/full/${cert.fichier}.webp`}
              alt={`Certificat ${cert.titre} délivré par ${cert.organisme} à Ibrahima LY (${cert.date})`}
              className="max-h-[75vh] w-auto max-w-full rounded-md bg-white object-contain shadow-2xl"
            />

            <div className="flex gap-3">
              <button type="button" onClick={() => decaler(-1)} className={boutonVisionneuse} aria-label="Certificat précédent">
                <ChevronLeft className="h-6 w-6" aria-hidden />
              </button>
              <button type="button" onClick={() => decaler(1)} className={boutonVisionneuse} aria-label="Certificat suivant">
                <ChevronRight className="h-6 w-6" aria-hidden />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
