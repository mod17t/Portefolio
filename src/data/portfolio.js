import imageGac from '../assets/objet-gac.webp'
import imageAesmaly from '../assets/objet-aesmaly.webp'
import imageDetex from '../assets/objet-detex.webp'
import images from './images.json'

// Tout le contenu du site est ici.
// \u2060 empêche une coupure de ligne au milieu de « back-end ».
export const portfolio = {
  nom: 'Modibo Toure',
  titre: 'développeur à Lyon',
  intro:
    "En alternance chez GAC Software, à Lyon, je travaille sur le back\u2060-\u2060end PHP et l'application mobile React Native. Je prépare en parallèle un Bachelor Concepteur Développeur d'Applications Numériques à l'IPI Lyon.",

  email: 'm.toure11@edu.igensia.com',
  // Les trois réalisations de la vitrine, de gauche à droite
  vitrine: [
    { lien: '#aesmaly', nom: 'AESMALY', detail: "Site d'une association", image: imageAesmaly },
    { lien: '#gac', nom: 'GAC Software', detail: 'Flotte automobile, web et mobile', image: imageGac },
    { lien: '#detex', nom: 'DeteX', detail: "Détection d'objets par caméra", image: imageDetex },
  ],

  // PDF à placer dans public/, par exemple '/cv-modibo-toure.pdf'. Vide : le lien est masqué.
  cvUrl: '',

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

  experiences: [
    {
      id: 'gac',
      entreprise: 'GAC Software',
      lieu: 'Lyon',
      periode: "Depuis août 2026",
      poste: 'Développeur en alternance',
      texte:
        "Je travaille sur un logiciel SaaS de gestion de flotte automobile : le back\u2060-\u2060end en PHP (Zend Framework, Symfony) et l'application mobile en React Native.",
      points: [
        "Tickets d'anomalie : analyse et correction de bugs",
        "Tickets d'évolution : conception technique et développement des changements demandés",
        'Mise en place de nouvelles fonctionnalités',
      ],
      image: { src: imageGac, ...images.gac, alt: 'Une camionnette et un téléphone' },
    },
    {
      id: 'aesmaly',
      entreprise: 'AESMALY',
      lieu: 'Lyon',
      periode: "D'avril à juin 2026",
      poste: 'Développeur web, stage',
      texte:
        "J'ai conçu, développé et mis en ligne le site de l'Association des Étudiants et Jeunes Maliens de Lyon. Il présente ses activités, facilite les adhésions et centralise les prises de contact.",
      points: [
        'Interface en React et Tailwind CSS',
        'Conteneur Docker avec Nginx',
        'Déploiement continu sur un VPS avec Dokploy',
      ],
      image: { src: imageAesmaly, ...images.aesmaly, alt: "Un écran qui affiche le site de l'AESMALY" },
      liens: [
        { nom: 'Voir aesmaly.com', url: 'https://aesmaly.com' },
        { nom: 'Lire le code sur GitHub', url: 'https://github.com/mod17t/AESMALY' },
      ],
    },
  ],

  projet: {
    nom: 'DeteX',
    image: { src: imageDetex, ...images.detex, alt: 'Une caméra de surveillance' },
    etat: 'Projet académique en cours, 2026-2027',
    texte:
      "Un logiciel de vidéosurveillance qui analyse les flux de caméras, détecte les objets choisis par le gestionnaire et l'alerte par e-mail.",
    points: [
      'Détection réglable par caméra : port du casque, téléphone, vélo, trottinette',
      'Règles horaires et alertes que le gestionnaire active lui-même',
      'Accès cloisonnés et tracés, conservation limitée, aucune reconnaissance faciale',
      "Cahier des charges : 500 caméras, 40 gestionnaires, une alerte en moins d'une minute",
    ],
    technos: 'Python, YOLO, React, PostgreSQL et UML.',
  },

  competences: [
    { contexte: 'Chez GAC Software', liste: ['PHP', 'Zend Framework', 'Symfony', 'React Native', 'MySQL'] },
    {
      contexte: "Pour l'AESMALY",
      liste: ['React', 'JavaScript', 'Tailwind CSS', 'Docker', 'Nginx', 'Dokploy'],
    },
    {
      contexte: 'En formation et projets personnels',
      liste: ['Java', 'Python', 'TypeScript', 'Laravel', 'PostgreSQL', 'YOLO', 'UML', 'Azure', 'Git'],
    },
    {
      contexte: "Avec l'IA",
      liste: ['Harness (Claude, Antigravity)', "Configuration d'agents", 'Automatisation'],
    },
  ],

  formation: [
    {
      periode: "Depuis octobre 2024",
      titre: "Bachelor Concepteur Développeur d'Applications Numériques",
      lieu: 'IPI, Lyon',
      texte:
        'Développement front-end et back-end, conception sécurisée et orientée objet, méthodes Agile, déploiement et qualité du code.',
    },
    {
      periode: "D'octobre 2023 à juin 2024",
      titre: '1re année de licence Business Intelligence',
      lieu: "Université Internationale Privée d'Excellence, Bamako",
      texte:
        'Algorithmique et structures de données, architecture réseaux, algèbre linéaire, probabilités et statistiques.',
    },
  ],

  langues: 'Français, langue maternelle. Anglais, niveau C2.',
  loisirs: 'Basketball, course à pied, et des exercices de code sur LeetCode et Codewars.',
}
