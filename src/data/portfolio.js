import aesmalyCover from '../assets/aesmaly.jpg'
import grynCover from '../assets/gryn.jpg'
import portfolioCover from '../assets/portfolio.jpg'

export const portfolio = {
  // --- Identité ---
  name: "Modibo Toure",
  firstName: "Modibo",
  initials: "MT",
  role: "Développeur Full-Stack",
  // Les phrases qui défilent dans le hero
  roles: [
    "Développeur",
    "Passionné de DevOps & Cloud",
    "Étudiant à l'IPI Lyon",
  ],
  tagline:
    "Étudiant en Bachelor Concepteur Développeur d'Applications Numériques à l'IPI Lyon, j'aime concevoir, développer et déployer des applications numériques.J'aime toucher à tout et chaque phase d'un projet me passionne.",
  // Badge affiché en haut du hero (laissez vide pour le masquer)
  availability:
    "En recherche d'alternance pour septembre 2026 — disponible dès août 2026",
  location: "Lyon, France",
  email: "m.toure11@edu.igensia.com",
  phone: "numéro retiré",
  phoneHref: "numéro retiré",
  cvUrl: "/cv-modibo-toure.pdf", // PDF placé dans public/

  // --- Formulaire de contact via EmailJS (emailjs.com) ---
  // La Public Key est faite pour être exposée côté client, ce n'est pas un secret.
  // Tant que serviceId/publicKey sont vides, le formulaire bascule sur le client mail.
  emailjs: {
    serviceId: "service_8l193cn",
    templateId: "template_8wolfbw",
    publicKey: "A9LaqPE2GQbRW5nE6",
  },

  // --- Réseaux sociaux (laissez vide pour masquer) ---
  socials: {
    github: "https://github.com/mod17t",
    codewars: "https://www.codewars.com/users/mod17t",
    linkedin: "", // 👉 ajoutez votre profil LinkedIn ici
  },

  // --- Section À propos ---
  about: {
    paragraphs: [
      "Bonjour ! Je suis étudiant en Bachelor Concepteur Développeur d'Applications Numériques à l'IPI Lyon, passionné par le développement d'applications, le DevOps et le Cloud. Je recherche une alternance pour septembre 2026, avec une disponibilité dès août 2026.",
      "J'aime construire des projets de bout en bout : concevoir, développer, mettre en production et automatiser.",
      "En dehors du code, je pratique le basketball et la course à pied, et j'entraîne ma logique sur des challenges LeetCode et Codewars. Je parle français (langue maternelle) et anglais (niveau C2).",
    ],
    stats: [
      { value: "C2", label: "Niveau d'anglais" },
      { value: "2026", label: "Alternance dès septembre" },
    ],
  },

  // --- Compétences ---
  skills: [
    {
      category: "Frontend",
      icon: "layout",
      items: [
        "ReactJS",
        "JavaScript / TypeScript",
        "Tailwind CSS",
        "HTML / CSS",
      ],
    },
    {
      category: "Backend & Données",
      icon: "server",
      items: [
        "PHP / Laravel",
        "Python",
        "MySQL (bases relationnelles)",
        "Conception sécurisée & POO",
      ],
    },
    {
      category: "DevOps & Cloud",
      icon: "tool",
      items: [
        "Docker & conteneurisation",
        "Microsoft Azure",
        "CI/CD",
        "Git / GitHub",
      ],
    },
  ],

  // --- Projets ---
  // repos : liste de dépôts GitHub (label + url), affichés au survol de la carte.
  // demo : lien vers une démo en ligne (laissez vide s'il n'y en a pas).
  projects: [
    {
      title: "Site web de l'AESMALY",
      description:
        "Conception, développement et déploiement du site de l'association AESMALY : présentation des activités, adhésions en ligne et centralisation des prises de contact. Conteneurisation Docker (nginx) et déploiement continu sur VPS avec Dokploy.",
      tags: ["ReactJS", "Tailwind CSS", "Docker", "Nginx", "Dokploy"],
      emoji: "🤝",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      image: aesmalyCover, // image de couverture (remplace le dégradé + emoji)
      repos: [{ label: "Code", url: "https://github.com/mod17t/AESMALY" }],
      demo: "https://aesmaly.com",
      featured: true,
    },
    {
      title: "Calculateur d'empreinte carbone",
      description:
        "Application web full-stack permettant de mesurer son empreinte carbone et d'obtenir des recommandations concrètes pour réduire son impact environnemental. Projet académique mené en équipe de 4.",
      tags: ["ReactJS", "PHP Laravel", "MySQL"],
      emoji: "🌱",
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      image: grynCover,
      repos: [
        { label: "Front-end", url: "https://github.com/mod17t/GRYN" },
        { label: "API", url: "https://github.com/Tmfouoyinda/gryn-api" },
      ],
      demo: "",
      featured: true,
    },
    {
      title: "SysWatch",
      description:
        "Outil de monitoring système développé en Python : surveillance de la consommation CPU et RAM, alertes dès qu'un seuil critique est atteint, et génération de rapports incluant la consommation et le top 5 des processus les plus gourmands.",
      tags: ["Python", "Monitoring système", "Alertes", "Rapports"],
      emoji: "📟",
      gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
      repos: [{ label: "Code", url: "https://github.com/mod17t/Syswatch" }],
      demo: "",
      featured: true,
    },
    {
      title: "Portfolio personnel",
      description:
        "Ce site ! Portfolio développé en ReactJS avec Vite : thème sombre/clair, animations au scroll, effet machine à écrire, formulaire de contact branché sur EmailJS et design entièrement responsive.",
      tags: ["ReactJS", "Vite", "CSS", "EmailJS"],
      emoji: "💼",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #22d3ee 100%)",
      image: portfolioCover,
      repos: [{ label: "Code", url: "https://github.com/mod17t/Portefolio" }],
      demo: "",
      featured: true,
    },
    {
      title: "Infrastructure CI/CD sur Azure",
      description:
        "Déploiement et gestion d'une infrastructure cloud Azure avec pipeline CI/CD : machines virtuelles, App Service, Azure SQL, Blob Storage et Azure Functions. Projets personnels d'exploration du cloud.",
      tags: ["Microsoft Azure", "CI/CD", "Azure SQL", "Azure Functions"],
      emoji: "☁️",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      repos: [],
      demo: "",
      featured: true,
    },
  ],

  // --- Parcours : expérience professionnelle et formation ---
  experience: [
    {
      period: "Avr. 2026 — Juin 2026",
      title: "Développeur Web — Stage",
      company: "AESMALY, Lyon",
      description:
        "Conception, développement et déploiement du site web de l'association : interface ReactJS + Tailwind CSS, conteneurisation Docker (nginx) et déploiement continu sur VPS via Dokploy.",
    },
    {
      period: "Oct. 2024 — Aujourd'hui",
      title: "Bachelor Concepteur Développeur d'Applications Numériques",
      company: "IPI, Lyon",
      description:
        "Formation full-stack et DevOps avec immersion progressive en environnement professionnel : développement front-end et back-end, conception d'applications sécurisées (POO), méthodes Agile, versioning Git/GitHub, déploiement et gestion de la qualité du code.",
    },
    {
      period: "Oct. 2023 — Juin 2024",
      title: "1re année de Licence Business Intelligence",
      company: "Université Internationale Privée d'Excellence (UIE), Bamako",
      description:
        "Algorithmique et structures de données, architecture réseaux, mathématiques (algèbre linéaire, probabilités et statistiques).",
    },
  ],
};
