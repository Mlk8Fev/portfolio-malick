export const profile = {
  name: "Malick Fadika",
  title: "Junior Digital Architect & Data / Software Developer",
  tagline:
    "Je construis des systèmes digitaux qui transforment les données en décisions — du code à l'architecture, de la donnée terrain à la décision stratégique.",
  email: "fadika503@gmail.com",
  phone: "07 87 43 19 01",
  location: "Abidjan, Côte d'Ivoire",
  cvUrl: "/cv-malick-fadika.pdf",
  social: {
    linkedin: "#",
    whatsapp: "https://wa.me/2250787431901",
    github: "#",
  },
  languages: [
    { name: "Français", level: "Natif" },
    { name: "Anglais", level: "Courant" },
  ],
};

export const about = {
  paragraphs: [
    "Mon parcours débute par une formation en Business Computing & Information Systems à l'University of Central Lancashire, où j'ai posé les bases d'une double compétence : comprendre les systèmes d'entreprise et savoir les construire techniquement.",
    "J'ai ensuite évolué dans le développement web FullStack — Webflow, WordPress, React/Node, PHP/Laravel — en accompagnant des structures dans leur transformation numérique et la conception d'applications complexes.",
    "Depuis 2024, je pilote les systèmes d'information de la FPHCI, où je conçois et déploie un système national de traçabilité agricole pour la filière hévéa : collecte de données producteurs, automatisation des processus, intégration de technologies QR Code et RFID, et gouvernance de données à grande échelle.",
    "En parallèle, je poursuis un MSc Computer Science à l'University of Gloucestershire, avec une spécialisation en Big Data, Business Intelligence et Machine Learning — pour structurer une expertise data solide au service de systèmes digitaux plus intelligents.",
    "Mon implication dans des projets associatifs (Royal Impact, Arche de Noé) reflète une conviction : la technologie n'a de valeur que si elle sert un impact réel, en particulier dans les filières agricoles et sociales africaines.",
  ],
};

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "HTML / CSS / JavaScript", level: 90 },
      { name: "React.js", level: 85 },
      { name: "Next.js", level: 75 },
      { name: "Flutter", level: 70 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js / Express", level: 85 },
      { name: "PHP / Laravel", level: 80 },
      { name: "API REST", level: 85 },
      { name: "Java (en progression)", level: 55 },
    ],
  },
  {
    category: "Base de données",
    items: [
      { name: "MySQL", level: 85 },
      { name: "PostgreSQL", level: 75 },
      { name: "Modélisation de données", level: 80 },
    ],
  },
  {
    category: "Data & Systèmes d'information",
    items: [
      { name: "Analyse de données & BI", level: 75 },
      { name: "Python (Data, ML)", level: 70 },
      { name: "QGIS / SIG", level: 70 },
      { name: "Architecture logicielle", level: 75 },
    ],
  },
  {
    category: "Outils & No-code",
    items: [
      { name: "Git / GitHub", level: 85 },
      { name: "Webflow / WordPress", level: 80 },
      { name: "Gestion de projet IT", level: 80 },
    ],
  },
];

export const experiences = [
  {
    role: "Responsable Informatique — Données & Développement Logiciel",
    org: "FPHCI (Fédération des OPA de Producteurs d'Hévéa de Côte d'Ivoire)",
    period: "Août 2024 — Aujourd'hui",
    context:
      "Évolution interne de l'administration de bases de données vers la direction IT de la fédération nationale de la filière hévéa.",
    mission: [
      "Conception, développement et mise en œuvre d'un système national de traçabilité agricole intégrant l'automatisation des processus.",
      "Pilotage d'un système national de collecte et centralisation des données des producteurs d'hévéa, avec coordination opérationnelle du projet.",
      "Gouvernance et intégration de données massives à grande échelle, supervision de solutions de reporting (statistiques agricoles et opérationnelles).",
      "Coordination technique : pilotage d'équipes, gestion de prestataires, rédaction de cahiers des charges, suivi de déploiement.",
      "Mise en œuvre de solutions Agritech innovantes : QR Code, RFID, identification magnétique.",
      "Formation des équipes et supervision des infrastructures informatiques.",
    ],
    stack: ["React", "Node.js", "PHP / Laravel", "Flutter", "MySQL", "QGIS"],
    impact:
      "Digitalisation complète de la chaîne de données producteurs d'une filière agricole nationale, de la collecte terrain à la décision stratégique.",
  },
  {
    role: "Junior Digital Architect",
    org: "EsdLab — Marcory INJS",
    period: "Août 2023 — Juillet 2024",
    context: "Conception d'applications web et mobiles pour des projets à forte complexité fonctionnelle.",
    mission: [
      "Développement de sites web no-code (Webflow, WordPress).",
      "Développement de logiciels FullStack (React.js, Node.js, PHP/Laravel).",
      "Gestion de projets informatiques de bout en bout.",
      "Conception de solutions e-commerce et marketing digital.",
    ],
    stack: ["React", "Node.js", "Laravel", "Webflow", "WordPress"],
    impact: "Livraison de plusieurs applications complexes type presse et réseaux sociaux.",
  },
  {
    role: "Consultant Junior en Développement de Solutions Logiciels",
    org: "Indépendant",
    period: "Avril 2023 — Juillet 2023",
    context: "Accompagnement de structures dans la définition et la mise en œuvre de leur stratégie digitale.",
    mission: [
      "Développement de solutions logicielles métier (PHP, Laravel, Flutter).",
      "Rédaction de stratégies technologiques et digitales.",
      "Analyse des stratégies de transformation numérique.",
    ],
    stack: ["PHP", "Laravel", "Flutter"],
    impact: "Structuration de feuilles de route digitales pour des organisations clientes.",
  },
  {
    role: "Consultant Community Management",
    org: "380 Degree Marketing et Communication",
    period: "Février 2023 — Juin 2023",
    context: "Gestion de la présence digitale et accompagnement à la transformation numérique de clients.",
    mission: [
      "Social Media Management.",
      "Analyse de transformation digitale.",
    ],
    stack: ["Marketing digital", "Analyse stratégique"],
    impact: "Renforcement de la présence digitale et de l'engagement des audiences clientes.",
  },
];

export const projects = [
  {
    title: "Système national de traçabilité agricole — Filière Hévéa",
    objective:
      "Digitaliser la traçabilité des producteurs d'hévéa à l'échelle nationale, de la parcelle au point de collecte.",
    stack: ["React", "Node.js", "PHP/Laravel", "MySQL", "QR Code", "RFID"],
    difficulty:
      "Conception d'une architecture capable d'intégrer des identifiants physiques (QR/RFID) à un système de données centralisé, tout en restant utilisable par des agents de terrain peu équipés.",
    result: "Déploiement national en cours, avec automatisation des processus de collecte et de centralisation.",
  },
  {
    title: "Plateforme de collecte et centralisation des données producteurs",
    objective:
      "Centraliser les données de milliers de producteurs d'hévéa pour piloter des statistiques agricoles fiables.",
    stack: ["Laravel", "MySQL", "BI / Reporting"],
    difficulty:
      "Gouvernance de données massives hétérogènes provenant de multiples sources terrain, avec exigence de fiabilité pour le reporting officiel.",
    result: "Mise en place de solutions de reporting avancées utilisées pour le pilotage opérationnel de la fédération.",
  },
  {
    title: "Carte digitale de producteurs avec fiches techniques géolocalisées",
    objective:
      "Visualiser et documenter les exploitations agricoles via une cartographie interactive incluant photos et données techniques.",
    stack: ["QGIS", "SIG", "PHP/Laravel"],
    difficulty:
      "Articuler des données géospatiales (SIG) avec une base applicative classique pour une exploitation simple par des non-techniciens.",
    result: "Outil de visualisation géospatiale exploité pour le suivi des exploitations.",
  },
  {
    title: "Systèmes d'archivage et interfaces web pour organisations ONG",
    objective:
      "Concevoir des sites et systèmes de gestion de dons pour Royal Impact et Arche de Noé.",
    stack: ["React", "Webflow", "Laravel"],
    difficulty:
      "Concilier budget limité, délais courts et exigences de fiabilité pour des systèmes de dons en ligne.",
    result: "Sites et interfaces utilisateurs livrés, renforçant la visibilité et la collecte de fonds des organisations.",
  },
];

export const education = [
  {
    degree: "MSc Computer Science (en ligne)",
    school: "University of Gloucestershire (Royaume-Uni)",
    period: "Depuis septembre 2025 — en cours",
    details: [
      "Principes des langages de programmation",
      "Sécurité des réseaux informatiques",
      "Big Data et Data Mining",
      "Business Intelligence",
      "Machine Learning",
      "Algorithmes et structures de données",
      "Architecture système et données",
    ],
  },
  {
    degree: "BSc (Hons) Business Computing and Information Systems",
    school: "University of Central Lancashire (Royaume-Uni)",
    period: "Septembre 2019 — Juin 2024",
    details: [
      "Gestion avancée des bases de données",
      "Communication d'entreprise et réseaux informatiques",
      "E-Commerce",
      "Systèmes d'information de gestion",
      "Développement de logiciels",
    ],
  },
  {
    degree: "Baccalauréat Série A1",
    school: "Collège Catholique Saint-Jean Bosco",
    period: "2019",
    details: [],
  },
];

export const certifications = [
  {
    title: "Intelligence Artificielle",
    org: "GoMyCode",
    details: [
      "Python",
      "Prétraitement de données",
      "Visualisation de données (Seaborn, Matplotlib)",
      "Test et implémentation de modèles Machine Learning supervisé et non-supervisé",
      "Projet final",
    ],
  },
  {
    title: "Professional Issues in IT",
    org: "NCC Education",
    details: [
      "Normes et questions relatives aux technologies de l'information",
      "Gestion de projets informatiques",
      "Déploiement d'applications logicielles",
      "Analyse et gestion des risques",
      "Qualité des logiciels",
    ],
  },
  {
    title: "Essentials of Marketing Digital",
    org: "Google Digital Garage",
    details: [],
  },
];

export const vision = {
  paragraphs: [
    "Je crois que la transformation digitale de l'Afrique se jouera sur le terrain — dans les filières agricoles, les organisations communautaires et les PME — bien avant qu'elle ne se joue dans les grandes métropoles tech.",
    "Mon ambition est de devenir architecte logiciel senior et expert data, capable de concevoir des systèmes d'information à l'échelle nationale, robustes et adaptés aux réalités locales.",
    "Je porte un intérêt particulier pour la fintech et les systèmes intelligents, comme prolongement naturel de mon travail actuel sur la traçabilité et la gouvernance de données agricoles.",
    "Contribuer à des systèmes agritech scalables, fiables et réellement utilisés par les acteurs de terrain reste le fil conducteur de mon parcours.",
  ],
};

export const currentlyWorkingOn = [
  "Extension du système de traçabilité national à de nouvelles zones de production",
  "MSc Computer Science — spécialisation Big Data & Machine Learning",
  "Exploration de cas d'usage fintech pour les filières agricoles",
];
