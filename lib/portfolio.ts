/**
 * Contenu du portfolio, centralisé ici pour être mis à jour sans toucher aux composants.
 * Pour ajouter un certificat : déposer le PDF dans `public/certificates/`, sa miniature WebP 800 px
 * dans `public/certificates/thumbs/` et sa version 1600 px dans `public/certificates/full/`
 * (même nom), puis ajouter une entrée dans `certificats`.
 * Pour remplacer une image, lui donner un nouveau nom : l'ancien reste en cache un jour.
 */

export const SITE_URL = "https://portfolio-ibrahimaly.vercel.app";

export const profil = {
  nom: "Ibrahima LY",
  titre: "Développeur Full Stack · Java / Angular · Mobile",
  accroche:
    "Développeur full stack chez Atos Sénégal, je conçois des plateformes métier sécurisées en Spring Boot et Angular pour des clients institutionnels, ainsi que des applications mobiles publiées sur l'App Store et Google Play.",
  ville: "Rufisque, Sénégal",
  email: "papalybn@gmail.com",
  telephone: "+221 78 520 40 78",
  telephoneLien: "+221785204078",
  whatsapp: "https://wa.me/221785204078",
  linkedin: "https://www.linkedin.com/in/ibrahima-ly-20196b1a7/",
  github: "https://github.com/ibrahima98",
  photo: "/images/ibrahima-ly-portrait.webp",
};

export type ProjetPro = {
  nom: string;
  contexte?: string;
  stack: string[];
  points: string[];
};

export const atos = {
  poste: "Développeur Full Stack & BPM",
  entreprise: "Atos Sénégal",
  lienEntreprise: "https://atos.net/en/africa",
  periode: "Avril 2025 – aujourd'hui",
  lieu: "Dakar",
  resume:
    "Conception et développement de plateformes métier pour des clients institutionnels, de la modélisation fonctionnelle jusqu'aux modules front et back.",
  projets: [
    {
      nom: "Système d'information de l'AREE",
      contexte: "Autorité de Régulation de l'Électricité et de l'Eau — Guinée",
      stack: ["Spring Boot", "Angular", "Keycloak", "ELK"],
      points: [
        "Plateforme de régulation des secteurs électricité et eau : opérateurs, licences, contrôles et obligations.",
        "Deux portails Angular distincts (agents de l'AREE et opérateurs régulés) avec cartographie interactive des concessions.",
        "Authentification SSO Keycloak, espaces isolés par type d'utilisateur et traçabilité complète des actions sensibles.",
      ],
    },
    {
      nom: "Gestion des prestataires externes",
      contexte: "Plateforme de gestion et de contrôle des prestations médicales",
      stack: ["Spring Boot", "Angular", "Keycloak"],
      points: [
        "Parcours de soin complet des employés : bon de consultation, consultation, prescription, délivrance en pharmacie et facturation.",
        "Rôles fins (agent, médecin, pharmacien, contrôleur) et QR codes pour sécuriser la prise en charge.",
        "Moteur d'alertes anti-fraude : doublons, usages massifs, écarts de facturation.",
      ],
    },
    {
      nom: "Gestion des déplacements — Atos BPM",
      contexte: "Automatisation des ordres de mission nationaux et internationaux",
      stack: ["jBPM", "BPMN 2.0", "Angular", "Keycloak"],
      points: [
        "Modélisation BPMN 2.0 : routage conditionnel et approbations multi-niveaux (managers, contrôle budgétaire, RH, logistique).",
        "Sous-processus réutilisables, pensés pour être déployés chez d'autres clients.",
        "Interface Angular de gestion des tâches et de suivi des workflows, synchronisée avec les variables de processus.",
      ],
    },
  ] satisfies ProjetPro[],
};

export type Application = {
  nom: string;
  icone: string;
  resume: string;
  points: string[];
  stack: string[];
  /** API et services externes consommés par l'application. */
  api: string[];
  liens: { label: string; href?: string }[];
};

export const freelance = {
  poste: "Développeur mobile — Freelance",
  periode: "2024 – aujourd'hui",
  lieu: "Dakar",
  resume:
    "Conception et développement d'applications mobiles de bout en bout, jusqu'à la publication sur les stores.",
};

export const applications: Application[] = [
  {
    nom: "Sakho Group",
    icone: "/images/sakho-group-icon.webp",
    resume: "Application d'information et de contenus religieux.",
    points: [
      "Coran complet (texte arabe, traduction française) importé depuis les API AlQuran Cloud et Quran.com, avec récitation audio QuranicAudio synchronisée verset par verset et téléchargeable pour l'écoute hors ligne.",
      "Horaires de prière calculés à partir de la position GPS, avec notifications à l'heure de chaque prière.",
      "Actualités de sites partenaires (API REST WordPress et flux RSS) et vidéos des chaînes YouTube, agrégées par mon API TypeScript sur Vercel avec PostgreSQL (Neon) et cache CDN.",
      "Livres PDF, tasbih, fonctionnement hors ligne (SQLite) et sécurité selon les recommandations OWASP / MASVS.",
    ],
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Vercel", "PostgreSQL"],
    api: ["AlQuran Cloud", "Quran.com", "QuranicAudio", "WordPress REST", "RSS", "YouTube"],
    liens: [
      { label: "App Store", href: "https://apps.apple.com/app/id6841694885" },
      { label: "Google Play — bientôt" },
    ],
  },
  {
    nom: "At-Taqwa",
    icone: "/images/attaqwa-logo.webp",
    resume: "Application d'apprentissage de la prière.",
    points: [
      "Apprentissage de la prière et de ses erreurs courantes, avec quiz.",
      "Horaires de prière récupérés depuis l'API Aladhan selon la localisation, avec notifications.",
      "Comptes utilisateurs et contenus gérés avec Firebase (Authentication, Firestore), espace d'administration.",
      "Version premium avec paiement mobile intégré via l'API PayDunya. Publiée sur iOS et Android.",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Firebase"],
    api: ["Aladhan", "PayDunya", "Firebase Auth", "Firestore"],
    liens: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.attaqwaAly.app",
      },
      { label: "App Store", href: "https://apps.apple.com/sn/app/at-taqwa/id6748707044" },
    ],
  },
];

export const avant = {
  poste: "Développeur Full Stack",
  entreprise: "Makkity S.A.",
  periode: "2022 – 2023",
  detail: "Application web avec Wappler, sécurisation des API (JWT) et gestion des permissions.",
};

export type Certificat = {
  titre: string;
  organisme: string;
  date: string;
  fichier: string;
};

export const certificats: Certificat[] = [
  { titre: "Cybersecurity & Safety Awareness 2026", organisme: "Atos", date: "Octobre 2026", fichier: "atos-cybersecurity-2026" },
  { titre: "Environmental Program & EMS 2026", organisme: "Atos", date: "Octobre 2026", fichier: "atos-environmental-ems-2026" },
  { titre: "Cybersecurity & Safety Awareness", organisme: "Atos", date: "Avril 2025", fichier: "atos-cybersecurity" },
  { titre: "Data Protection (RGPD)", organisme: "Atos", date: "Avril 2025", fichier: "atos-data-protection-training" },
  { titre: "Human Firewall", organisme: "Atos", date: "Avril 2025", fichier: "atos-human-firewall" },
  { titre: "Code of Ethics", organisme: "Atos", date: "Avril 2025", fichier: "atos-code-ethics" },
  { titre: "Financial Integrity", organisme: "Atos", date: "Avril 2025", fichier: "atos-financial-integrity" },
  { titre: "Environmental Program & EMS", organisme: "Atos", date: "Avril 2025", fichier: "atos-environmental-ems" },
  { titre: "Certification Java", organisme: "CodinGame", date: "Août 2024", fichier: "codingame-java" },
  { titre: "DevOps on AWS: Code, Build, and Test", organisme: "AWS · Coursera", date: "Juillet 2024", fichier: "coursera-devops-aws" },
];

export const competences: { categorie: string; items: string[] }[] = [
  { categorie: "Back-end", items: ["Java", "Spring Boot", "Python", "Flask", "Node.js", "API REST", "JWT", "OAuth 2"] },
  { categorie: "Front-end", items: ["Angular", "React", "Next.js", "TypeScript", "HTML / CSS"] },
  { categorie: "Mobile", items: ["React Native", "Expo", "App Store", "Google Play"] },
  { categorie: "Sécurité & BPM", items: ["Keycloak (SSO)", "OWASP", "jBPM", "BPMN 2.0"] },
  { categorie: "Données", items: ["PostgreSQL", "MySQL", "Oracle", "SQLite", "NoSQL"] },
  { categorie: "DevOps", items: ["Git", "GitHub Actions", "Docker", "Vercel", "ELK"] },
];

export const formations = [
  {
    titre: "Diplôme de Formation Technique et Professionnelle (DFTP3), mention Bien",
    ecole: "Sup'Info Sénégal",
    periode: "2019 – 2022",
    detail: "Programmation et développement : Java, Python, web et mobile, bases de données, réseaux et sécurité.",
  },
  {
    titre: "Certificat Développement Data",
    ecole: "Sonatel Academy — Orange Digital Center",
    periode: "2024",
    detail: "Formation intensive et sélective de 10 mois : Python, machine learning, big data, API, SQL / NoSQL.",
  },
  {
    titre: "Développement Full Stack Java",
    ecole: "Programme Force-N — UN-CHK",
    periode: "2023 – 2024",
    detail: "Spring Boot, Angular, MySQL.",
  },
];
