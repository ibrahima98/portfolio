import { profil } from "@/lib/portfolio";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-2 py-8 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} {profil.nom} — {profil.ville}</p>
        <p>
          <a href={`mailto:${profil.email}`} className="hover:text-foreground hover:underline">
            {profil.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
