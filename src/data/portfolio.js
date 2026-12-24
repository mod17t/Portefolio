import imageAesmaly from '../assets/aesmaly.webp'

// Tout le contenu du site est ici.
// \u2060 empêche une coupure de ligne au milieu de « back-end », \u00a0 avant un deux-points.
export const portfolio = {
  nom: 'Modibo Abdoul Kader Toure',
  titre: 'Je suis développeur à Lyon',
  intro:
    "Ce qui me passionne\u00a0: le développement d’applications, le DevOps et le cloud. En alternance chez GAC Software, je travaille sur le back\u2060-\u2060end PHP et sur l’application mobile en React Native. En parallèle, je prépare un Bachelor Concepteur Développeur d’Applications Numériques à l’IPI Lyon.",

  email: 'm.toure11@edu.igensia.com',

  // La clé publique EmailJS est faite pour être exposée côté client, ce n'est pas un secret.
  emailjs: {
    serviceId: 'service_8l193cn',
    templateId: 'template_8wolfbw',
    publicKey: 'A9LaqPE2GQbRW5nE6',
  },

  cv: '/CV-Modibo-Toure.pdf',

  liens: [
    { nom: 'LinkedIn', url: 'https://www.linkedin.com/in/modibo-toure-005772347' },
    { nom: 'GitHub', url: 'https://github.com/mod17t' },
    { nom: 'Codewars', url: 'https://www.codewars.com/users/mod17t' },
  ],

  // Les étapes du fil, de la plus ancienne à la plus récente.
  // Avec `texte` ou `points`, l'étape est dépliée au chargement et se replie au clic.
  // Dans `texte`, \n sépare deux paragraphes.
  parcours: [
    {
      id: 'licence',
      annee: '2023',
      precision: 'Bamako',
      titre: 'Licence Business Intelligence',
      resume: "1re année à l’Université Internationale Privée d’Excellence, d’octobre 2023 à juin 2024",
      points: [
        'Algorithmique et structures de données',
        'Architecture réseaux',
        'Mathématiques\u00a0: algèbre linéaire, probabilités et statistiques',
      ],
    },
    {
      id: 'transition',
      annee: '2024',
      precision: 'De Bamako à Lyon',
      titre: 'La transition',
      resume: 'Mon arrivée en France pour mes études',
      texte:
        "J’ai quitté Bamako pour venir étudier à Lyon, et c’est une très belle expérience. Je me fais des amis venus de partout et j’apprends auprès de plein de personnes différentes, avec des histoires et des objectifs différents. J’apprends à être autonome, je m’améliore de jour en jour et je grandis.",
    },
    {
      id: 'bachelor',
      annee: '2024',
      precision: 'Lyon',
      titre: "Bachelor Concepteur Développeur d’Applications Numériques",
      resume: "À l’IPI Lyon, depuis octobre 2024",
      texte:
        "Je me forme au développement full stack et au DevOps, avec une immersion progressive en entreprise.",
      points: [
        'Développement front\u2060-\u2060end et back\u2060-\u2060end',
        "Conception d’applications sécurisées et programmation orientée objet",
        'Méthodologie DevOps, déploiement et qualité du code',
        'Méthodes Agile, gestion de versions avec Git et GitHub',
      ],
    },
    {
      id: 'aesmaly',
      annee: '2026',
      precision: 'Avril à juin',
      titre: 'AESMALY',
      resume: 'Développeur web en stage à Lyon',
      texte:
        "J’ai conçu, développé et déployé le site de l’Association des Étudiants et Jeunes Maliens de Lyon. Il présente ses activités, facilite les adhésions et centralise les demandes de contact.\nJ’étais fier de le voir en ligne, et content d’être utile aux étudiants et aux jeunes Maliens de Lyon. Quand j’ai vu de vraies personnes s’en servir, ça a été un déclic\u00a0: j’ai eu envie de continuer dans ce métier.",
      points: [
        "J’ai développé l’interface avec React et Tailwind CSS",
        "J’ai conteneurisé le site avec Docker et Nginx",
        "J’ai mis en place le déploiement continu sur un VPS avec Dokploy",
      ],
      technos: 'React, Tailwind CSS, Docker, Nginx, Dokploy',
      liens: [
        { nom: 'Voir aesmaly.com', url: 'https://aesmaly.com' },
        { nom: 'Lire le code sur GitHub', url: 'https://github.com/mod17t/AESMALY' },
      ],
      image: { src: imageAesmaly, width: 1400, height: 691, alt: "Page d’accueil du site de l’AESMALY" },
    },
    {
      id: 'gac',
      annee: '2026',
      precision: 'Depuis août',
      titre: 'GAC Software',
      resume: 'Développeur en alternance à Lyon',
      texte:
        "Je participe à la conception technique, au développement et à la maintenance d’un logiciel SaaS de gestion de flotte automobile, côté back\u2060-\u2060end et côté application mobile. L’éditeur compte plus de 150 salariés.",
      points: [
        "Tickets d’anomalie\u00a0: j’analyse et je corrige des bugs",
        "Tickets d’évolution\u00a0: je conçois et je développe les changements demandés",
        'Je mets en place de nouvelles fonctionnalités',
      ],
      technos: 'PHP (Zend Framework, Symfony), JavaScript (React Native), MySQL, Docker, Docker Compose',
    },
    {
      id: 'detex',
      annee: '2026',
      precision: 'Depuis octobre',
      titre: 'DeteX',
      resume: "Logiciel de détection d’objets par caméra, projet académique en cours",
      texte:
        "Je travaille sur un logiciel de vidéosurveillance intelligente. Il analyse les flux des caméras, détecte les objets choisis par le gestionnaire et le prévient par e\u2060-\u2060mail.",
      points: [
        'Détection réglable pour chaque caméra\u00a0: port du casque, téléphone, vélo, trottinette',
        'Règles horaires et alertes que le gestionnaire active lui\u2060-\u2060même',
        'Sécurité et RGPD\u00a0: accès cloisonnés et tracés, conservation limitée des données, aucune reconnaissance faciale',
        "Cahier des charges\u00a0: 500 caméras, 40 gestionnaires et une alerte en moins d’une minute",
      ],
      technos: 'Python, YOLO, React, PostgreSQL, UML',
    },
  ],

  // `ou` : les étapes du parcours (id) où la compétence a servi. Il alimente les filtres.
  competences: [
    {
      domaine: 'Je développe des back\u2060-\u2060ends',
      liste: [
        { nom: 'PHP', ou: ['gac'] },
        { nom: 'Zend Framework', ou: ['gac'] },
        { nom: 'Symfony', ou: ['gac'] },
        { nom: 'Laravel' },
        { nom: 'Java' },
        { nom: 'Python', ou: ['detex'] },
      ],
    },
    {
      domaine: 'Je crée des interfaces web et mobiles',
      liste: [
        { nom: 'JavaScript', ou: ['gac', 'aesmaly'] },
        { nom: 'TypeScript' },
        { nom: 'React', ou: ['aesmaly', 'detex'] },
        { nom: 'React Native', ou: ['gac'] },
        { nom: 'Tailwind CSS', ou: ['aesmaly'] },
      ],
    },
    {
      domaine: 'Je travaille avec des bases de données',
      liste: [
        { nom: 'MySQL', ou: ['gac'] },
        { nom: 'PostgreSQL', ou: ['detex'] },
      ],
    },
    {
      domaine: 'Je conteneurise et je déploie',
      liste: [
        { nom: 'Docker', ou: ['gac', 'aesmaly'] },
        { nom: 'Docker Compose', ou: ['gac'] },
        { nom: 'Nginx', ou: ['aesmaly'] },
        { nom: 'Dokploy', ou: ['aesmaly'] },
        { nom: 'Microsoft Azure' },
      ],
    },
    {
      domaine: "J’automatise et j’explore l’IA",
      liste: [
        { nom: 'Harness (Claude, Antigravity)' },
        { nom: 'Écriture de skills' },
        { nom: "Configuration d’agents" },
        { nom: 'Gestion du contexte' },
        { nom: "Optimisation de l’usage des tokens" },
        { nom: 'Automatisation' },
        { nom: 'Tâches planifiées' },
        { nom: 'YOLO', ou: ['detex'] },
      ],
    },
    {
      domaine: "Je conçois et je m’organise",
      liste: [
        { nom: 'UML', ou: ['detex'] },
        { nom: 'Git', ou: ['gac'] },
        { nom: 'Méthodes Agile', ou: ['gac'] },
      ],
    },
  ],
  filtres: [
    { id: 'gac', nom: 'Chez GAC Software' },
    { id: 'aesmaly', nom: "À l’AESMALY" },
    { id: 'detex', nom: 'Sur DeteX' },
  ],

  langues: [
    { salut: 'Bonjour', code: 'fr', nom: 'Français', niveau: 'Ma langue maternelle' },
    {
      salut: 'Hello',
      code: 'en',
      nom: 'Anglais, niveau C2',
      niveau: "C’est ma seconde langue\u00a0: je l’utilise au travail et avec mes amis du monde entier.",
    },
  ],

  // Se lit à la suite de « J'adore ». \n sépare deux paragraphes.
  passions: [
    {
      icone: 'sommet',
      nom: 'le développement personnel',
      texte:
        "Je veux m’améliorer chaque jour et devenir la meilleure version de moi\u2060-\u2060même. Pour y arriver, je lis, je m’instruis et je fais du sport. Tout ce qui suit va dans ce sens.",
    },
    {
      icone: 'code',
      nom: 'relever des challenges de code',
      texte:
        "J’aime chercher une solution, la faire fonctionner, puis la simplifier. Je m’entraîne sur LeetCode, Codewars et Level Up, une plateforme que j’ai développée avec Claude. Elle me propose un parcours de formation personnalisé et corrige automatiquement mes exercices en PHP, Python, Java, C, assembleur et SQL.",
      liens: [
        { nom: 'Voir Level Up sur GitHub', url: 'https://github.com/mod17t/level-up' },
        { nom: 'Mon profil Codewars', url: 'https://www.codewars.com/users/mod17t' },
      ],
    },
    {
      icone: 'cube',
      nom: 'construire des choses',
      texte:
        "Ce qui me plaît, c’est de partir d’une idée et d’aboutir à un outil dont les gens se servent. J’ai mis en ligne le site d’une association et je travaille maintenant sur DeteX, un logiciel de détection d’objets. Chaque projet m’apprend quelque chose que je réutilise dans le suivant.",
    },
    {
      icone: 'nuage',
      nom: 'la sécurité, le DevOps et le cloud',
      texte:
        "J’aime mettre une application en ligne, automatiser son déploiement et la protéger.",
    },
    {
      icone: 'boucle',
      nom: 'créer des automatisations',
      texte:
        "Quand une tâche revient souvent, je cherche à ne plus la faire à la main\u00a0: j’écris un skill, je la confie à un agent ou je la planifie. Le temps gagné, je le consacre aux problèmes qui demandent de la réflexion.",
    },
    {
      icone: 'etincelle',
      nom: "explorer avec l’IA",
      texte:
        "Je teste de nouveaux outils pour voir jusqu’où ils peuvent aller. Je configure des agents, je soigne le contexte que je leur donne et je cherche à obtenir plus avec moins de tokens. C’est un domaine qui change vite, et c’est ce qui me donne envie d’y revenir.\nJe m’en sers aussi pour créer de nombreux outils et petites applis qui facilitent mon quotidien, par exemple pour suivre mes entraînements à la salle ou m’aider dans mes études. Vous pouvez en voir une partie sur mon GitHub.",
      liens: [{ nom: 'Mon profil GitHub', url: 'https://github.com/mod17t' }],
    },
    {
      icone: 'ballon',
      nom: 'faire du basket',
      texte:
        "J’y joue depuis que je suis très jeune. Ça m’aide à améliorer ma concentration, et ça me détend.",
    },
    {
      icone: 'chaussure',
      nom: 'courir',
      texte:
        "Ça me vide la tête. Je cours aussi pour l’endurance\u00a0: pour ma santé et pour mon souffle.",
    },
    {
      icone: 'haltere',
      nom: 'aller à la salle de sport',
      texte:
        "J’y vais pour rester en bonne santé, mieux me concentrer et garder un bon physique. J’y retrouve aussi ce que j’aime dans le code\u00a0: la régularité, la patience et des progrès qui finissent par se voir.",
    },
  ],
}
