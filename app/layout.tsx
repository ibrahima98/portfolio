import { BonneAnnee } from "@/components/bonne-annee";
import { ThemeProvider } from "@/components/theme-provider";
import { SITE_URL, profil } from "@/lib/portfolio";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Navigation from "../components/Navigation";
import Footer from "../components/footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const description =
  "Ibrahima LY, développeur full stack Java / Spring Boot / Angular chez Atos Sénégal et développeur mobile React Native (applications publiées sur l'App Store et Google Play). Rufisque, Sénégal.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${profil.nom} — Développeur Full Stack & Mobile`,
  description,
  authors: [{ name: profil.nom, url: SITE_URL }],
  keywords: [
    "Ibrahima LY",
    "développeur full stack",
    "Spring Boot",
    "Angular",
    "React Native",
    "Atos Sénégal",
    "Dakar",
    "Sénégal",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${profil.nom} — Développeur Full Stack & Mobile`,
    description,
    url: SITE_URL,
    siteName: profil.nom,
    locale: "fr_FR",
    type: "profile",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e131b" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profil.nom,
  url: SITE_URL,
  image: `${SITE_URL}${profil.photo}`,
  jobTitle: "Développeur Full Stack",
  worksFor: { "@type": "Organization", name: "Atos Sénégal" },
  email: `mailto:${profil.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Rufisque", addressCountry: "SN" },
  sameAs: [profil.linkedin, profil.github],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Aller au contenu
        </a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Navigation />
          <main id="contenu" className="pt-16">
            {children}
          </main>
          <Footer />
          <BonneAnnee />
        </ThemeProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
