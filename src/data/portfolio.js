import imageAesmaly from '../assets/aesmaly.webp'

// Tout le contenu du site est ici.
// \u2060 empêche une coupure de ligne au milieu de « back-end ».
export const portfolio = {
  nom: 'Modibo Toure',
  titre: 'Je suis développeur à Lyon',
  intro:
    "En alternance chez GAC Software, je travaille sur le back\u2060-\u2060end PHP et l'application mobile React Native. Je prépare en parallèle un Bachelor Concepteur Développeur d'Applications Numériques à l'IPI Lyon. Ce qui me passionne : le développement d'applications, le DevOps et le Cloud.",

  email: 'm.toure11@edu.igensia.com',

  // La clé publique EmailJS est faite pour être exposée côté client, ce n'est pas un secret.
  emailjs: {
    serviceId: 'service_8l193cn',
    templateId: 'template_8wolfbw',
    publicKey: 'A9LaqPE2GQbRW5nE6',
  },

  cv: '/CV-Modibo-Toure.pdf',

  liens: [
    { nom: 'GitHub', url: 'https://github.com/mod17t' },
    { nom: 'Codewars', url: 'https://www.codewars.com/users/mod17t' },
  ],

  // Les étapes du fil, de la plus ancienne à la plus récente.
  // Avec `texte` ou `points`, l'étape est dépliée au chargement et se replie au clic.
  parcours: [
    {
      id: 'licence',
      annee: '2023',
      precision: 'Bamako',
      titre: 'Licence Business Intelligence',
      resume: "1re année à l'Université Internationale Privée d'Excellence, d'octobre 2023 à juin 2024.",
      points: [
        'Algorithmique et structures de données',
        'Architecture réseaux',
        'Mathématiques : algèbre linéaire, probabilités et statistiques',
      ],
    },
    {
      id: 'bachelor',
      annee: '2024',
      precision: 'Lyon',
      titre: "Bachelor Concepteur Développeur d'Applications Numériques",
      resume: "À l'IPI Lyon, depuis octobre 2024.",
      texte:
        'Une formation de développeur full stack et DevOps, avec une immersion progressive en entreprise.',
      points: [
        'Développement front\u2060-\u2060end et back\u2060-\u2060end',
        "Conception d'applications sécurisées, programmation orientée objet",
        'Méthodologie DevOps, déploiement et qualité du code',
        'Méthodes Agile, versioning avec Git et GitHub',
      ],
    },
    {
      id: 'aesmaly',
      annee: '2026',
      precision: 'Avril à juin',
      titre: 'AESMALY',
      resume: 'Développeur web, stage à Lyon',
      texte:
        "J'ai conçu, développé et déployé le site de l'Association des Étudiants et Jeunes Maliens de Lyon. Il présente ses activités, facilite les adhésions et centralise les prises de contact.",
      points: [
        "Développement de l'interface avec React et Tailwind CSS",
        'Conteneurisation avec Docker et Nginx',
        'Déploiement continu sur un VPS avec Dokploy',
      ],
      technos: 'React, Tailwind CSS, Docker, Nginx, Dokploy',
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
      resume: 'Développeur en alternance à Lyon',
      texte:
        "Chez cet éditeur de plus de 150 salariés, je participe à la conception technique, au développement et à la maintenance d'un logiciel SaaS de gestion de flotte automobile. Je travaille sur le back\u2060-\u2060end et sur l'application mobile.",
      points: [
        "Tickets d'anomalie : analyse et correction de bugs",
        "Tickets d'évolution : conception technique et développement des changements demandés",
        'Mise en place de nouvelles fonctionnalités',
      ],
      technos: 'PHP (Zend Framework, Symfony), JavaScript (React Native), MySQL, Docker, Docker Compose',
    },
    {
      id: 'detex',
      annee: '2026',
      precision: 'Depuis octobre',
      titre: 'DeteX',
      resume: "Logiciel de détection d'objets par caméra, projet académique en cours",
      texte:
        "Un logiciel de vidéosurveillance intelligente : il analyse les flux de caméras, détecte les objets choisis par le gestionnaire et l'alerte par e\u2060-\u2060mail.",
      points: [
        'Détection réglable caméra par caméra : port du casque, téléphone, vélo, trottinette',
        'Règles horaires et alertes que le gestionnaire active lui\u2060-\u2060même',
        'Sécurité et RGPD : accès cloisonnés et tracés, conservation limitée, aucune reconnaissance faciale',
        "Cahier des charges : 500 caméras, 40 gestionnaires, une alerte en moins d'une minute",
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
      domaine: "J'automatise et j'explore l'IA",
      liste: [
        { nom: 'Harness (Claude, Antigravity)' },
        { nom: 'Écriture de skills' },
        { nom: "Configuration d'agents" },
        { nom: 'Gestion du contexte' },
        { nom: "Optimisation de l'usage de tokens" },
        { nom: 'Automatisation' },
        { nom: 'Tâches planifiées' },
        { nom: 'YOLO', ou: ['detex'] },
      ],
    },
    {
      domaine: "Je conçois et je m'organise",
      liste: [
        { nom: 'UML', ou: ['detex'] },
        { nom: 'Git', ou: ['gac'] },
        { nom: 'Méthodes Agile', ou: ['gac'] },
      ],
    },
  ],
  filtres: [
    { id: 'gac', nom: 'Chez GAC Software' },
    { id: 'aesmaly', nom: "À l'AESMALY" },
    { id: 'detex', nom: 'Dans DeteX' },
  ],

  langues: [
    { salut: 'Bonjour', code: 'fr', nom: 'Français', niveau: 'Ma langue maternelle' },
    {
      salut: 'Hello',
      code: 'en',
      nom: 'Anglais, niveau C2',
      niveau: "C'est ma seconde langue : je l'utilise au travail et pour discuter avec mes amis du monde entier.",
    },
  ],

  // Se lit à la suite de « J'adore »
  passions: [
    {
      icone: 'sommet',
      nom: 'le développement personnel',
      texte:
        "Je cherche à m'améliorer chaque jour et à devenir la meilleure version de moi\u2060-\u2060même. Pour y arriver, je lis, je m'éduque et je fais du sport. Tout ce qui suit va dans le même sens.",
    },
    {
      icone: 'code',
      nom: 'relever des challenges de code',
      texte:
        "Je m'entraîne sur LeetCode, sur Codewars et sur Level Up, une plateforme que j'ai développée avec Claude. Elle corrige automatiquement mes exercices en PHP, Python, Java, C, assembleur et SQL. J'aime chercher une solution, la faire marcher, puis la rendre plus simple.",
      liens: [
        { nom: 'Voir Level Up sur GitHub', url: 'https://github.com/mod17t/level-up' },
        { nom: 'Mon profil Codewars', url: 'https://www.codewars.com/users/mod17t' },
      ],
    },
    {
      icone: 'cube',
      nom: 'construire des choses',
      texte:
        "Ce qui me plaît, c'est de partir d'une idée et d'arriver à un outil dont les gens se servent. J'ai mis en ligne le site d'une association, et je travaille maintenant sur DeteX, un logiciel de détection d'objets. À chaque projet, j'apprends quelque chose que je réutilise dans le suivant.",
    },
    {
      icone: 'nuage',
      nom: 'la sécurité, le DevOps et le cloud',
      texte:
        "J'aime mettre une application en ligne, automatiser son déploiement et comprendre comment la protéger. J'ai déployé le site de l'AESMALY sur un VPS avec Docker et Nginx, et une application Python sur Microsoft Azure avec GitHub Actions. Côté sécurité, je m'entraîne au pentest sur Root⁠-⁠Me, par exemple sur les injections SQL.",
    },
    {
      icone: 'boucle',
      nom: 'faire des automatisations',
      texte:
        "Quand une tâche revient souvent, je cherche comment ne plus la faire à la main. J'écris un skill, je la confie à un agent ou je la planifie. Le temps gagné va aux problèmes qui demandent de réfléchir.",
    },
    {
      icone: 'etincelle',
      nom: "explorer avec l'IA",
      texte:
        "Je teste de nouveaux outils et je regarde jusqu'où ils peuvent aller. Je configure des agents, je soigne le contexte que je leur donne et je cherche à obtenir plus avec moins de tokens. C'est un domaine qui change vite, et c'est ce qui me donne envie d'y revenir. Je m'en sers aussi pour construire de nombreux outils et petites applis qui facilitent mon quotidien, par exemple pour suivre mon entraînement à la salle ou pour mes études. Vous pouvez en voir une partie sur mon GitHub.",
      liens: [{ nom: 'Voir mon GitHub', url: 'https://github.com/mod17t' }],
    },
    {
      icone: 'ballon',
      nom: 'faire du basket',
      texte:
        "J'aime en faire, et j'en fais depuis que je suis très jeune. Ça m'aide aussi à améliorer ma concentration.",
    },
    {
      icone: 'haltere',
      nom: 'aller à la salle de sport',
      texte:
        "J'y vais pour rester en bonne santé, améliorer ma concentration et garder un bon physique. J'y retrouve aussi ce que j'aime dans le code : de la régularité, de la patience et des progrès qui finissent par se voir.",
    },
  ],
}
