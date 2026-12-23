import imageAesmaly from '../assets/aesmaly.webp'

// Tout le contenu du site est ici.
// \u2060 empêche une coupure de ligne au milieu de « back-end ».
export const portfolio = {
  nom: 'Modibo Toure',
  titre: 'Développeur à Lyon',
  intro:
    "En alternance chez GAC Software, je travaille sur le back\u2060-\u2060end PHP et l'application mobile React Native. Je prépare en parallèle un Bachelor Concepteur Développeur d'Applications Numériques à l'IPI Lyon.",

  email: 'm.toure11@edu.igensia.com',

  // La clé publique EmailJS est faite pour être exposée côté client, ce n'est pas un secret.
  emailjs: {
    serviceId: 'service_8l193cn',
    templateId: 'template_8wolfbw',
    publicKey: 'A9LaqPE2GQbRW5nE6',
  },

  liens: [
    { nom: 'GitHub', url: 'https://github.com/mod17t' },
    { nom: 'Codewars', url: 'https://www.codewars.com/users/mod17t' },
  ],

  // Les étapes du fil, de la plus ancienne à la plus récente.
  // Avec `textes`, l'étape s'ouvre au clic. `ouverte` : dépliée au chargement.
  parcours: [
    {
      id: 'licence',
      annee: '2023',
      precision: 'Bamako',
      titre: 'Licence Business Intelligence',
      resume: "1re année à l'Université Internationale Privée d'Excellence.",
    },
    {
      id: 'bachelor',
      annee: '2024',
      precision: 'Lyon',
      titre: "Bachelor Concepteur Développeur d'Applications Numériques",
      resume: "À l'IPI Lyon, depuis octobre 2024.",
    },
    {
      id: 'aesmaly',
      annee: '2026',
      precision: 'Avril à juin',
      titre: 'AESMALY',
      resume: 'Développeur web, stage',
      textes: [
        "Le site de l'Association des Étudiants et Jeunes Maliens de Lyon, conçu, développé et mis en ligne.",
        'Interface en React et Tailwind CSS, conteneur Docker avec Nginx, déploiement continu sur un VPS avec Dokploy.',
      ],
      liens: [
        { nom: 'Voir aesmaly.com', url: 'https://aesmaly.com' },
        { nom: 'Lire le code sur GitHub', url: 'https://github.com/mod17t/AESMALY' },
      ],
      image: { src: imageAesmaly, width: 1400, height: 691, alt: "Page d'accueil du site de l'AESMALY" },
    },
    {
      id: 'gac',
      annee: '2026',
      precision: 'Depuis août',
      titre: 'GAC Software',
      resume: 'Développeur en alternance',
      ouverte: true,
      textes: [
        "Un logiciel SaaS de gestion de flotte automobile : le back\u2060-\u2060end en PHP (Zend Framework, Symfony) et l'application mobile en React Native.",
        "Analyse et correction d'anomalies, conception technique et développement des évolutions, mise en place de nouvelles fonctionnalités.",
      ],
    },
    {
      id: 'detex',
      annee: '2026',
      precision: 'à 2027, en cours',
      titre: 'DeteX',
      resume: 'Projet académique',
      textes: [
        "Un logiciel de vidéosurveillance qui analyse les flux de caméras, détecte les objets choisis par le gestionnaire et l'alerte par e\u2060-\u2060mail.",
        "Les accès sont tracés, la conservation est limitée et il n'y a aucune reconnaissance faciale. Le cahier des charges prévoit 500 caméras, 40 gestionnaires et une alerte en moins d'une minute.",
        'Python, YOLO, React, PostgreSQL et UML.',
      ],
    },
  ],

  competences: [
    { contexte: 'Chez GAC Software', liste: ['PHP', 'Zend Framework', 'Symfony', 'React Native', 'MySQL'] },
    {
      contexte: "Pour l'AESMALY",
      liste: ['React', 'JavaScript', 'Tailwind CSS', 'Docker', 'Nginx', 'Dokploy'],
    },
    {
      contexte: 'Formation et projets',
      liste: ['Java', 'Python', 'TypeScript', 'Laravel', 'PostgreSQL', 'YOLO', 'UML', 'Azure', 'Git'],
    },
    {
      contexte: "Avec l'IA",
      liste: ['Harness (Claude, Antigravity)', "Configuration d'agents", 'Automatisation'],
    },
  ],

  langues: 'Français, langue maternelle. Anglais, niveau C2.',
}
