import {
  applications,
  atos,
  avant,
  certificats,
  competences,
  formations,
  freelance,
  profil,
} from "@/lib/portfolio";
import { Github, Linkedin } from "@/components/brand-icons";
import { CertificatsGalerie } from "@/components/certificats-galerie";
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";

function Section({
  id,
  titre,
  intro,
  children,
  className = "",
}: {
  id: string;
  titre: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className={`scroll-mt-16 py-16 sm:py-20 ${className}`}>
      <div className="container">
        <h2 id={`${id}-titre`} className="text-2xl font-bold tracking-tight sm:text-3xl">
          {titre}
        </h2>
        {intro && <p className="mt-3 max-w-2xl text-muted-foreground">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Tags({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-foreground">
          {item}
        </li>
      ))}
    </ul>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
      {items.map((point) => (
        <li key={point} className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-primary/60">
          {point}
        </li>
      ))}
    </ul>
  );
}

const boutonPrincipal =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90";
const boutonSecondaire =
  "inline-flex items-center justify-center gap-2 rounded-md border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted";

export default function Home() {
  const contacts = [
    { icon: Mail, label: "E-mail", valeur: profil.email, href: `mailto:${profil.email}` },
    { icon: Phone, label: "Téléphone", valeur: profil.telephone, href: `tel:${profil.telephoneLien}` },
    { icon: MessageCircle, label: "WhatsApp", valeur: profil.telephone, href: profil.whatsapp, externe: true },
    { icon: Linkedin, label: "LinkedIn", valeur: "ibrahima-ly", href: profil.linkedin, externe: true },
    { icon: Github, label: "GitHub", valeur: "ibrahima98", href: profil.github, externe: true },
    { icon: MapPin, label: "Localisation", valeur: profil.ville },
  ];

  return (
    <>
      {/* En-tête */}
      <section className="border-b bg-card">
        <div className="container flex flex-col-reverse items-center gap-10 py-14 sm:py-20 md:flex-row md:justify-between">
          <div className="max-w-2xl text-center md:text-left">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{profil.nom}</h1>
            <p className="mt-3 text-lg font-semibold text-primary sm:text-xl">{profil.titre}</p>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{profil.accroche}</p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" aria-hidden />
              {profil.ville}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <a href="#contact" className={boutonPrincipal}>
                Me contacter
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a href="#experience" className={boutonSecondaire}>
                Voir mon expérience
              </a>
            </div>
            <div className="mt-6 flex justify-center gap-2 md:justify-start">
              <a
                href={profil.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profil LinkedIn (nouvel onglet)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <Linkedin className="h-5 w-5" aria-hidden />
              </a>
              <a
                href={profil.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profil GitHub (nouvel onglet)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <Github className="h-5 w-5" aria-hidden />
              </a>
            </div>
          </div>
          <Image
            src={profil.photo}
            alt={`Portrait de ${profil.nom}`}
            width={280}
            height={280}
            priority
            sizes="(min-width: 640px) 280px, 200px"
            className="h-[200px] w-[200px] shrink-0 rounded-full object-cover shadow-lg ring-4 ring-background sm:h-[280px] sm:w-[280px]"
          />
        </div>
      </section>

      {/* Expérience */}
      <Section id="experience" titre="Expérience professionnelle">
        <article className="rounded-lg border bg-card p-5 sm:p-8">
          <header className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold">{atos.poste}</h3>
              <p className="mt-1 font-medium">
                <a
                  href={atos.lienEntreprise}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {atos.entreprise}
                </a>
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              {atos.periode} · {atos.lieu}
            </p>
          </header>
          <p className="mt-4 text-muted-foreground">{atos.resume}</p>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {atos.projets.map((projet) => (
              <div key={projet.nom} className="flex flex-col rounded-lg border bg-background p-5">
                <h4 className="font-semibold leading-snug">{projet.nom}</h4>
                {projet.contexte && <p className="mt-1 text-sm text-muted-foreground">{projet.contexte}</p>}
                <div className="mt-4 flex-1">
                  <Points items={projet.points} />
                </div>
                <div className="mt-5">
                  <Tags items={projet.stack} label={`Technologies — ${projet.nom}`} />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="mt-6 rounded-lg border bg-card p-5 sm:p-8">
          <header className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-xl font-semibold">{freelance.poste}</h3>
            <p className="text-sm text-muted-foreground">
              {freelance.periode} · {freelance.lieu}
            </p>
          </header>
          <p className="mt-4 text-muted-foreground">
            {freelance.resume}{" "}
            <a href="#applications" className="font-medium text-primary hover:underline">
              Voir les applications publiées
            </a>
          </p>
        </article>

        <p className="mt-6 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">Avant :</span> {avant.poste} chez {avant.entreprise} (
          {avant.periode}) — {avant.detail}
        </p>
      </Section>

      {/* Applications */}
      <Section
        id="applications"
        titre="Applications publiées"
        intro="Applications mobiles développées de bout en bout, de l'intégration d'API existantes à la publication sur les stores."
        className="border-y bg-card"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {applications.map((app) => (
            <article key={app.nom} className="flex flex-col rounded-lg border bg-background p-5 sm:p-7">
              <header className="flex items-center gap-4">
                <Image
                  src={app.icone}
                  alt=""
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-2xl border"
                />
                <div>
                  <h3 className="text-xl font-semibold">{app.nom}</h3>
                  <p className="text-sm text-muted-foreground">{app.resume}</p>
                </div>
              </header>
              <div className="mt-5 flex-1">
                <Points items={app.points} />
              </div>
              <div className="mt-5 space-y-3">
                <Tags items={app.stack} label={`Technologies — ${app.nom}`} />
                <p className="text-sm">
                  <span className="font-semibold">API consommées : </span>
                  <span className="text-muted-foreground">{app.api.join(" · ")}</span>
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {app.liens.map((lien) =>
                  lien.href ? (
                    <a
                      key={lien.label}
                      href={lien.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={boutonSecondaire}
                      aria-label={`${app.nom} sur ${lien.label} (nouvel onglet)`}
                    >
                      {lien.label}
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  ) : (
                    <span
                      key={lien.label}
                      className="inline-flex items-center rounded-md border border-dashed px-5 py-2.5 text-sm text-muted-foreground"
                    >
                      {lien.label}
                    </span>
                  )
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Certificats */}
      <Section
        id="certificats"
        titre="Certificats"
        intro="Cliquez sur un certificat pour l'afficher en grand."
      >
        <CertificatsGalerie certificats={certificats} />
      </Section>

      {/* Compétences et formation */}
      <Section id="competences" titre="Compétences et formation" className="border-y bg-card">
        <div className="grid gap-12 lg:grid-cols-2">
          <dl className="space-y-5">
            {competences.map((groupe) => (
              <div key={groupe.categorie} className="grid gap-2 sm:grid-cols-[140px_1fr]">
                <dt className="font-semibold">{groupe.categorie}</dt>
                <dd>
                  <Tags items={groupe.items} label={groupe.categorie} />
                </dd>
              </div>
            ))}
          </dl>
          <ol className="space-y-6">
            {formations.map((f) => (
              <li key={f.titre} className="border-l-2 border-primary/40 pl-4">
                <h3 className="font-semibold leading-snug">{f.titre}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {f.ecole} · {f.periode}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{f.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Contact */}
      <Section
        id="contact"
        titre="Contact"
        intro="Une question sur mes applications, une opportunité ou un projet ? Écrivez-moi, je réponds rapidement."
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contacts.map(({ icon: Icon, label, valeur, href, externe }) => {
            const contenu = (
              <>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted-foreground">{label}</span>
                  <span className="block truncate font-medium">{valeur}</span>
                </span>
              </>
            );
            const classes = "flex items-center gap-4 rounded-lg border bg-card p-4";
            return (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    {...(externe ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`${classes} transition-colors hover:border-primary/50 hover:bg-accent/50`}
                  >
                    {contenu}
                  </a>
                ) : (
                  <div className={classes}>{contenu}</div>
                )}
              </li>
            );
          })}
        </ul>
        <a href={`mailto:${profil.email}`} className={`${boutonPrincipal} mt-8`}>
          <Mail className="h-4 w-4" aria-hidden />
          Envoyer un e-mail
        </a>
      </Section>
    </>
  );
}
