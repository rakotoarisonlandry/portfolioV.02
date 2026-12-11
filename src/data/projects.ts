export type Project = {
  slug: string;
  title: string;
  category: ("Web" | "Mobile" | "Expérimentation")[];
  label: string;
  summary: string;
  image?: string;
  color: string;
  stack: string[];
  context: string;
  approach: string;
  features: string[];
  live?: string;
  github?: string;
  /** Projet en cours de développement : affiché avec un badge, sans démo ni code. */
  status?: "wip";
  /** Nature du visuel quand ce n'est pas une capture réelle : affichée en légende. */
  visual?: "maquette" | "schema";
};
export const projects: Project[] = [
  {
    slug: "robia",
    title: "RobIA",
    category: ["Web", "Mobile"],
    label: "SEO LOCAL · INTELLIGENCE ARTIFICIELLE",
    summary:
      "Un écosystème web et mobile pour rendre le SEO local plus accessible et passer de l’audit à l’action.",
    image: "/assets/robia.png",
    visual: "maquette",
    live: "https://robiacopilot.site/",
    color: "violet",
    stack: ["React", "TypeScript", "Vite", "React Native", "Expo", "Turborepo"],
    context:
      "RobIA est un projet d’équipe : une plateforme d’audit SEO local assistée par intelligence artificielle. L’enjeu est de présenter des informations complexes dans des interfaces lisibles, du premier contact sur la vitrine au suivi quotidien sur mobile.",
    approach:
      "Trois interfaces complémentaires, organisées dans un monorepo : une vitrine pour découvrir le produit, un dashboard pour piloter son activité et une application Expo pour retrouver les parcours sur mobile. Elles consomment une API commune, dont le backend NestJS et le moteur IA Python sont maintenus dans un dépôt séparé.",
    features: [
      "Site vitrine en React et Vite",
      "Dashboard client : audits, suivi et visualisation des données",
      "Application mobile React Native avec Expo Router",
      "Parcours d’audit, rapports, établissements et opportunités",
      "Organisation du frontend avec pnpm et Turborepo",
    ],
  },
  {
    slug: "plastikoo",
    title: "Plastikôo",
    category: ["Web"],
    label: "ÉCONOMIE CIRCULAIRE · PLATEFORME WEB",
    summary:
      "Connecter collecte, recyclage et communauté autour de la valorisation des déchets plastiques.",
    image: "/assets/plastikoofront.png",
    color: "mint",
    stack: ["Next.js", "Node.js", "Tailwind CSS"],
    context:
      "Plastikôo transforme les déchets plastiques en matériaux de construction. La plateforme web accompagne cette démarche en donnant une présence numérique au projet et en reliant ses activités.",
    approach:
      "Une expérience web pour présenter la démarche, accompagner la collecte et soutenir l’engagement de la communauté, en complément de l’application mobile.",
    features: [
      "Présentation du projet et de sa mission",
      "Parcours liés à la collecte et au recyclage",
      "Interface responsive",
      "Écosystème web et mobile",
    ],
    live: "https://plastikoo.mg/",
  },
  {
    slug: "plastikoo-mobile",
    title: "Plastikôo Mobile",
    category: ["Mobile"],
    label: "APPLICATION MOBILE · IMPACT ENVIRONNEMENTAL",
    summary:
      "Mettre la collecte de plastique et l’engagement communautaire à portée de main.",
    image: "/assets/mobileapk.png",
    color: "peach",
    stack: ["React Native", "TypeScript", "MySQL"],
    context:
      "Une application mobile complémentaire à la plateforme Plastikôo pour accompagner les utilisateurs dans la collecte des déchets plastiques.",
    approach:
      "Des parcours pensés pour un usage mobile et un système de récompenses pour encourager la participation à la démarche de recyclage.",
    features: [
      "Collecte de déchets plastiques",
      "Système de récompenses",
      "Engagement de la communauté",
      "Application multiplateforme",
    ],
  },
  {
    slug: "gestion-candidats",
    title: "RecrutPro",
    category: ["Web"],
    label: "FULL STACK · API REST & TESTS",
    summary:
      "Une application de gestion de candidats, de l’API sécurisée à l’interface, couverte par des tests à chaque niveau.",
    image: "/assets/gestion-candidats.png",
    color: "violet",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "JWT", "Vitest", "Playwright"],
    context:
      "Un espace de recrutement pour gérer des candidats : authentification, création, édition, suivi et export. Le projet couvre toute la chaîne, du front-end à l’API.",
    approach:
      "Deux dépôts séparés. Côté API : Node.js, Express et TypeScript, données dans MongoDB avec Mongoose, authentification JWT, validation Zod, limitation de débit et journalisation, testés avec Jest et Supertest, avec des tests de charge k6. Côté interface : React, TypeScript, React Query, React Hook Form et Tailwind CSS, testés avec Vitest, Testing Library et Playwright.",
    features: [
      "Connexion sécurisée par JWT",
      "Liste des candidats avec filtres et pagination",
      "Création, édition, détail et suppression",
      "Validation asynchrone des candidatures",
      "Export PDF",
      "Tests unitaires, d’intégration, E2E et de charge",
    ],
    live: "https://frontend-gestion-candidat.onrender.com/",
    github: "https://github.com/rakotoarisonlandry/Frontend-gestion-candidat",
  },
  {
    slug: "petri-network",
    title: "Petri Network",
    category: ["Web", "Expérimentation"],
    label: "SIMULATION · RÉSEAU DE TRANSPORT",
    summary:
      "Simuler un réseau ferroviaire de 3 trains et 5 stations, avec une gestion automatique des conflits.",
    image: "/assets/petri-reseau.png",
    visual: "schema",
    color: "blue",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Radix UI"],
    context:
      "Une application web qui modélise un réseau de transport à l’aide d’un réseau de Petri : 3 trains circulent entre 5 stations et doivent partager les quais et les voies sans collision.",
    approach:
      "Traduire un modèle formel en tableau de bord lisible : l’état des stations, des quais et des signaux évolue en temps réel, et chaque événement est consigné dans un journal d’activité.",
    features: [
      "Simulation de 3 trains sur 5 stations",
      "Gestion automatique des conflits d’accès aux quais",
      "Tableau de bord temps réel : quais, signaux, passagers",
      "Journal d’activité et statistiques système",
    ],
    live: "https://petri-network-simulation.vercel.app/",
    github: "https://github.com/rakotoarisonlandry/petri-network-simulation",
  },
  {
    slug: "enseignant",
    title: "Enseignant",
    category: ["Mobile"],
    label: "APPLICATION MOBILE · GESTION",
    summary:
      "Une application mobile pour gérer les enseignants, leurs heures et leurs salaires, avec des statistiques en graphique.",
    image: "/assets/enseignant.png",
    visual: "maquette",
    color: "violet",
    stack: ["React Native", "Expo", "TypeScript", "Expo Router", "NativeWind", "Axios"],
    context:
      "Gérer les enseignants d’un établissement : nombre d’heures, taux horaire et salaire, avec une vue d’ensemble de la masse salariale.",
    approach:
      "Une application Expo organisée en onglets avec Expo Router et stylée avec NativeWind. Les données passent par une API REST via Axios, et le graphique des salaires est tracé avec react-native-chart-kit.",
    features: [
      "Liste des enseignants : heures, taux horaire et salaire",
      "Ajout, modification et suppression",
      "Salaire minimum, maximum et masse salariale",
      "Graphique comparatif des salaires",
      "Navigation par onglets avec Expo Router",
    ],
    github: "https://github.com/rakotoarisonlandry/Enseignant_crud_mobile",
  },
  {
    slug: "medecin",
    title: "Médecin",
    category: ["Web"],
    label: "API REST · CLEAN ARCHITECTURE",
    summary:
      "Une API de gestion des médecins et de leurs prestations, écrite en Clean Architecture, en PHP puis en Node.js.",
    image: "/assets/medecin.png",
    visual: "schema",
    color: "blue",
    stack: ["Node.js", "Express", "PHP", "MySQL", "Clean Architecture"],
    context:
      "Gérer des médecins, leur nombre de jours travaillés et leur taux journalier afin de calculer leurs prestations.",
    approach:
      "Le code est découpé en couches : présentation (routes et contrôleurs), cas d’usage, domaine (l’entité Medecin et le calcul de la prestation) et infrastructure (le dépôt MySQL). Le projet existe en deux versions, l’une en PHP, l’autre en Node.js avec Express.",
    features: [
      "CRUD complet des médecins",
      "Calcul de la prestation : jours × taux journalier",
      "Statistiques de performance",
      "Architecture en couches : présentation, application, domaine, infrastructure",
      "Persistance MySQL",
    ],
    github: "https://github.com/rakotoarisonlandry/medecin_express_api",
  },
  {
    slug: "tech-paradise",
    title: "Tech Paradise",
    category: ["Web"],
    label: "E-COMMERCE · EXPÉRIENCE D’ACHAT",
    summary:
      "Une boutique en ligne, de la découverte des produits au paiement.",
    image: "/assets/e-commerce.png",
    color: "blue",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Stripe"],
    context:
      "Un projet e-commerce qui réunit catalogue, filtres et gestion dans une interface moderne.",
    approach:
      "Structurer le parcours d’achat pour faciliter la recherche des produits, avec une intégration de paiement et un espace d’administration.",
    features: [
      "Catalogue et filtres avancés",
      "Intégration du paiement",
      "Dashboard d’administration",
      "Interface adaptée au mobile",
    ],
    live: "https://ln-techparadise.vercel.app/",
    github: "https://github.com/rakotoarisonlandry/Tech-Paradise",
  },
  {
    slug: "e-tatasiaka",
    title: "E-Tatasiaka",
    category: ["Web", "Mobile"],
    label: "MESSAGERIE · TEMPS RÉEL",
    summary:
      "Une expérience de conversation autour des échanges et du partage multimédia.",
    image: "/assets/e-tatasiaka.png",
    color: "violet",
    stack: ["Next.js", "React Native", "TypeScript"],
    context:
      "Un projet de messagerie pour explorer les interactions en temps réel et les échanges entre utilisateurs.",
    approach:
      "Réunir conversations de groupe et partage multimédia dans un parcours de messagerie accessible sur plusieurs supports.",
    features: [
      "Messagerie en temps réel",
      "Conversations de groupe",
      "Partage multimédia",
      "Expérience multiplateforme",
    ],
    github: "https://github.com/rakotoarisonlandry/tatasiaka/",
  },
  {
    slug: "maze",
    title: "Maze Explorer",
    category: ["Web", "Expérimentation"],
    label: "ALGORITHMES · VISUALISATION",
    summary:
      "Comprendre la recherche de chemins grâce à une exploration visuelle de labyrinthes.",
    image: "/assets/mage.png",
    color: "mint",
    stack: ["Next.js"],
    context:
      "Une expérimentation autour de la visualisation de labyrinthes et des algorithmes de recherche de chemins.",
    approach:
      "Rendre le comportement des algorithmes plus concret grâce à une visualisation en 3D et à la comparaison des parcours.",
    features: [
      "Visualisation de labyrinthes en 3D",
      "Recherche de chemins",
      "Comparaison multi-objectifs",
    ],
    live: "https://labyrinthe-wvfp.onrender.com/",
  },
  {
    slug: "portfolio-v2",
    title: "Portfolio v2",
    category: ["Web"],
    label: "IDENTITÉ · DESIGN & DÉVELOPPEMENT",
    summary:
      "Une nouvelle façon de présenter mon parcours et mes projets numériques.",
    image: "/assets/portfolioV2.png",
    color: "peach",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    context:
      "La deuxième version de mon portfolio personnel, centrée sur la présentation des projets et des compétences.",
    approach:
      "Faire évoluer l’identité visuelle et la navigation avec une interface responsive et une hiérarchie de contenu plus claire.",
    features: [
      "Présentation des réalisations",
      "Parcours et compétences",
      "Design responsive",
    ],
    live: "https://landrybrigea.vercel.app/",
    github: "https://github.com/rakotoarisonlandry/Portfolio.v2",
  },
  {
    slug: "portfolio-v1",
    title: "Portfolio v1",
    category: ["Web"],
    label: "ARCHIVES · PREMIER PORTFOLIO",
    summary: "Les premières bases de mon identité de développeur sur le web.",
    image: "/assets/portfoliov1.png",
    color: "blue",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    context:
      "La première version de mon portfolio, réunissant projets, compétences et informations de contact.",
    approach:
      "Construire une présence personnelle sur le web avec une structure simple et une première sélection de réalisations.",
    features: [
      "Présentation personnelle",
      "Galerie de projets",
      "Informations de contact",
    ],
    live: "https://landryportfolio.onrender.com/",
  },
  {
    slug: "orbit",
    title: "Orbit",
    category: ["Web"],
    label: "COLLABORATION · TEMPS RÉEL",
    summary:
      "Un outil de gestion de projet en équipe : des tableaux Kanban synchronisés en temps réel entre tous les membres.",
    image: "/assets/orbit.png",
    color: "violet",
    stack: ["Next.js", "TypeScript", "Node.js", "WebSocket", "PostgreSQL", "Prisma"],
    context:
      "Une équipe Agile a besoin de voir l’avancement du sprint au même instant. Orbit réunit tâches, sprints et membres dans un espace partagé.",
    approach:
      "Un front-end Next.js et une API Node.js. Chaque déplacement de carte est diffusé par WebSocket à tous les membres connectés. Les données sont modélisées avec Prisma sur PostgreSQL, avec des rôles et des permissions par projet.",
    features: [
      "Tableaux Kanban en glisser-déposer",
      "Synchronisation en temps réel entre les membres",
      "Sprints, estimations et suivi d’avancement",
      "Rôles et permissions par projet",
      "Tests de bout en bout avec Playwright",
    ],
    status: "wip",
    visual: "maquette",
  },
  {
    slug: "vola",
    title: "Vola",
    category: ["Mobile"],
    label: "FINTECH · BUDGET PERSONNEL",
    summary:
      "Une application mobile pour suivre ses dépenses au quotidien, pensée pour les usages du mobile money.",
    image: "/assets/vola.png",
    color: "mint",
    stack: ["React Native", "Expo", "TypeScript", "Spring Boot", "PostgreSQL", "JWT"],
    context:
      "À Madagascar, une grande partie des paiements passe par le mobile money. Vola aide à garder une vue claire de son budget : dépenses, revenus et objectifs d’épargne.",
    approach:
      "Une application Expo qui fonctionne hors ligne et se synchronise avec une API Spring Boot sécurisée par JWT. Les données sont modélisées dans PostgreSQL et les graphiques restent lisibles sur petit écran.",
    features: [
      "Saisie rapide des dépenses et des revenus",
      "Catégories et budgets mensuels",
      "Objectifs d’épargne",
      "Mode hors ligne avec synchronisation",
      "Statistiques en graphiques",
    ],
    status: "wip",
    visual: "maquette",
  },
  {
    slug: "pulse",
    title: "Pulse",
    category: ["Web"],
    label: "DEVOPS · SUPERVISION D’API",
    summary:
      "Un tableau de bord pour surveiller la santé de ses API : disponibilité, temps de réponse et alertes.",
    image: "/assets/pulse.png",
    color: "peach",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "Grafana", "Jenkins"],
    context:
      "Quand une API tombe, l’équipe doit le savoir avant ses utilisateurs. Pulse interroge régulièrement des points d’accès, enregistre leurs temps de réponse et prévient en cas d’incident.",
    approach:
      "Un service Node.js planifie les vérifications et stocke les mesures dans PostgreSQL, que Grafana met en graphiques. L’ensemble tourne dans Docker et chaque modification passe par un pipeline Jenkins : tests, construction de l’image, déploiement.",
    features: [
      "Vérifications planifiées des points d’accès",
      "Historique des temps de réponse et de la disponibilité",
      "Alertes par e-mail en cas d’incident",
      "Tableaux de bord Grafana",
      "Pipeline CI/CD Jenkins et conteneurs Docker",
    ],
    status: "wip",
    visual: "maquette",
  },
];
