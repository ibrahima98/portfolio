import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Page introuvable</h1>
      <p className="mt-4 text-lg text-muted-foreground">Cette page n&apos;existe pas ou a été déplacée.</p>
      <Link href="/" className="mt-8 font-medium text-primary hover:underline">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
