// All site content lives here. Strings are { fr, en } pairs; plain strings are language-neutral.

export const profile = {
  name: 'Andy Douangpanya',
  role: { fr: 'Développeur full-stack en devenir', en: 'Aspiring full-stack developer' },
  city: 'Montréal',
  email: 'andydouang@gmail.com',
  github: 'https://github.com/Andyd201',
  linkedin: 'https://www.linkedin.com/in/andy-douangpanya-732672378/',
  cv: '/cv/CV_Andy_Douangpanya.pdf',
  photo: '/images/andy.webp',
  availability: {
    fr: 'Disponible pour un stage crédité à temps plein dès le 15 mars 2027',
    en: 'Available for a full-time credited internship starting March 15, 2027',
  },
  pitch: {
    fr: "Étudiant en développement d'applications au Collège de Maisonneuve. Je construis des projets qui tournent pour vrai : une base de données de cartes TCG en ligne, une boutique en production et ce site, hébergé chez moi sur un Raspberry Pi dans Docker.",
    en: 'Application development student at Collège de Maisonneuve. I build things that actually run: a live TCG card database, an online store in production and this very site, self-hosted in Docker on a Raspberry Pi.',
  },
  stats: [
    { label: { fr: 'Classe', en: 'Class' }, value: { fr: 'Full-stack', en: 'Full-stack' } },
    { label: { fr: 'Base', en: 'Based in' }, value: 'Montréal, QC' },
    { label: { fr: 'Langues', en: 'Languages' }, value: 'FR · EN' },
    { label: { fr: 'Stage', en: 'Internship' }, value: { fr: '15 mars 2027', en: 'Mar 15, 2027' } },
  ],
}

export const projects = [
  {
    slug: 'foreign-card-tcg',
    number: '001',
    name: 'Foreign Card TCG',
    type: 'Full-stack',
    typeKey: 'back',
    rarity: { fr: 'Holo rare', en: 'Holo rare' },
    holo: true,
    year: '2026',
    team: { fr: 'Solo', en: 'Solo' },
    status: { fr: 'En ligne', en: 'Live' },
    art: { glyph: '{ API }', from: '#3b1d6e', to: '#c2410c' },
    cover: { src: '/projects/foreign-card-tcg/set-jjk.webp', zoom: 2.4, origin: '4% 96%' },
    gallery: [
      {
        src: '/projects/foreign-card-tcg/accueil.webp',
        alt: { fr: "Page d'accueil : les sets classés par licence", en: 'Home page: sets grouped by franchise' },
      },
      {
        src: '/projects/foreign-card-tcg/set-jjk.webp',
        alt: { fr: 'Liste des 151 cartes du set JJK-01, avec recherche et filtres par rareté', en: 'The 151-card JJK-01 set list, with search and rarity filters' },
      },
    ],
    summary: {
      fr: 'Une base de données des cartes TCG asiatiques (Japon, Corée, Chine) : images, numéros et raretés, set par set.',
      en: 'A database of Asian TCG cards (Japan, Korea, China): images, card numbers and rarities, set by set.',
    },
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'Vitest', 'GitHub Actions', 'Cloudflare', 'Claude API'],
    links: [
      { label: { fr: 'Voir le site', en: 'Visit site' }, href: 'https://foreigncardtcg.com/' },
      { label: { fr: 'Code sur GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Andyd201/aikaho-jjk-guide' },
    ],
    context: {
      fr: "Les cartes TCG sorties seulement en Asie (comme Aikaho Jujutsu Kaisen ou Demon Slayer) sont difficiles à identifier : peu de listes complètes, souvent dans une autre langue. J'ai créé une référence claire et bilingue pour les collectionneurs, reliée à la boutique Eyesight Collectibles pour que chaque carte mène à un produit.",
      en: 'TCG cards released only in Asia (like Aikaho Jujutsu Kaisen or Demon Slayer) are hard to identify: few complete lists, often in another language. I built a clear, bilingual reference for collectors, tied to the Eyesight Collectibles shop so every card leads to a product.',
    },
    role: {
      fr: 'Projet personnel, de A à Z : base de données, API, interface, tests, déploiement et sécurité.',
      en: 'Personal project, end to end: database, API, interface, tests, deployment and security.',
    },
    did: [
      {
        fr: 'Base PostgreSQL (jeux, sets, raretés, cartes) avec migrations appliquées automatiquement au démarrage de l’API',
        en: 'PostgreSQL database (games, sets, rarities, cards) with migrations applied automatically when the API starts',
      },
      {
        fr: 'API REST en Node.js / Express 5, en SQL direct sans ORM : recherche partielle, filtres multi-raretés, tri',
        en: 'REST API in Node.js / Express 5, plain SQL with no ORM: partial search, multi-rarity filters, sorting',
      },
      {
        fr: 'Interface React (Vite) bilingue, avec recherche et filtres conservés dans l’URL',
        en: 'Bilingual React (Vite) interface, with search and filters kept in the URL',
      },
      {
        fr: 'Tests Vitest + Supertest contre une vraie base Postgres, lancés à chaque push par GitHub Actions',
        en: 'Vitest + Supertest tests against a real Postgres database, run on every push by GitHub Actions',
      },
      {
        fr: 'API et base dans Docker Compose sur un Raspberry Pi 4 (ARM64), exposées par Cloudflare Tunnel, avec sauvegardes',
        en: 'API and database in Docker Compose on a Raspberry Pi 4 (ARM64), exposed through Cloudflare Tunnel, with backups',
      },
      {
        fr: 'Page /admin pour importer un set à partir de photos : conversion en WebP, lecture des cartes par Claude Vision, puis validation',
        en: '/admin page to import a set from photos: WebP conversion, card reading with Claude Vision, then review',
      },
      {
        fr: 'Admin protégé par Cloudflare Access, avec vérification du jeton signé côté API',
        en: 'Admin protected by Cloudflare Access, with the signed token verified by the API',
      },
      {
        fr: 'Association automatique de chaque carte à son produit WooCommerce chez Eyesight Collectibles',
        en: 'Automatic matching of each card to its WooCommerce product at Eyesight Collectibles',
      },
      {
        fr: 'Référencement : balises par page, données structurées JSON-LD, sitemap généré à partir de l’API',
        en: 'SEO: per-page tags, JSON-LD structured data, sitemap generated from the API',
      },
    ],
    learned: {
      fr: "Mener un vrai produit de bout en bout : concevoir une base de données qui évolue, tester contre une vraie base, sécuriser une interface d'administration et automatiser le travail répétitif (l'import de 151 cartes).",
      en: 'Shipping a real product end to end: designing a database that evolves, testing against a real database, securing an admin interface and automating repetitive work (importing 151 cards).',
    },
  },
  {
    slug: 'eyesight-collectibles',
    number: '002',
    name: { fr: 'Boutique Eyesight Collectibles', en: 'Eyesight Collectibles Store' },
    type: 'E-commerce',
    typeKey: 'cms',
    rarity: { fr: 'Rare', en: 'Rare' },
    holo: false,
    year: '2024 →',
    team: { fr: 'Client réel', en: 'Real client' },
    status: { fr: 'En production', en: 'In production' },
    art: { glyph: '<shop/>', from: '#0f4c5c', to: '#1f9d8a' },
    cover: { src: '/projects/eyesight-collectibles/boutique.webp', zoom: 1.9, origin: '62% 18%' },
    gallery: [
      {
        src: '/projects/eyesight-collectibles/accueil.webp',
        alt: { fr: "Page d'accueil bilingue de la boutique", en: 'Bilingual store home page' },
      },
      {
        src: '/projects/eyesight-collectibles/boutique.webp',
        alt: { fr: 'Catalogue WooCommerce : catégories, recherche et filtre par prix', en: 'WooCommerce catalog: categories, search and price filter' },
      },
    ],
    summary: {
      fr: 'La boutique en ligne bilingue d’un vendeur montréalais de cartes TCG coréennes, Kayou et asiatiques.',
      en: 'The bilingual online store of a Montréal seller of Korean, Kayou and Asian TCG cards.',
    },
    stack: ['WordPress', 'WooCommerce', 'SEO', { fr: 'Bilingue FR/EN', en: 'Bilingual FR/EN' }, { fr: 'Réseaux sociaux', en: 'Social media' }],
    links: [{ label: { fr: 'Voir la boutique', en: 'Visit the shop' }, href: 'https://eyesightcollectibles.com/' }],
    context: {
      fr: "Eyesight Collectibles vend des cartes Pokémon coréennes, Kayou et d'autres TCG asiatiques. La boutique expédie partout au Canada, vend aussi chez L'Imaginaire et dans les conventions, et avait besoin d'un site fiable, bilingue et facile à trouver.",
      en: "Eyesight Collectibles sells Korean Pokémon, Kayou and other Asian TCG cards. The shop ships across Canada, also sells at L'Imaginaire and at card shows, and needed a reliable, bilingual site that's easy to find.",
    },
    role: {
      fr: 'Gestionnaire web et médias sociaux, depuis 2024.',
      en: 'Web and social media manager since 2024.',
    },
    did: [
      { fr: 'Développement et maintenance de la boutique WordPress/WooCommerce', en: 'Develop and maintain the WordPress/WooCommerce store' },
      { fr: 'Gestion des produits et du contenu du site', en: 'Manage products and site content' },
      { fr: 'Gestion des comptes de réseaux sociaux', en: 'Run the social media accounts' },
      { fr: 'Partenariat avec mon site Foreign Card TCG, qui dirige les collectionneurs vers la boutique', en: 'Partnership with my Foreign Card TCG site, which sends collectors to the shop' },
    ],
    learned: {
      fr: 'Travailler pour un vrai client, avec de vraies ventes : la fiabilité passe avant tout.',
      en: 'Working for a real client with real sales: reliability comes first.',
    },
  },
  {
    slug: 'voiture-autonome',
    number: '003',
    name: { fr: 'Voiture autonome', en: 'Self-driving car' },
    type: { fr: 'Embarqué', en: 'Embedded' },
    typeKey: 'lang',
    rarity: { fr: 'Rare', en: 'Rare' },
    holo: false,
    year: '2026',
    team: { fr: 'Équipe de 4', en: 'Team of 4' },
    status: { fr: 'Terminé', en: 'Completed' },
    art: { glyph: 'py', from: '#14532d', to: '#65a30d' },
    cover: { src: '/projects/voiture-autonome/voiture.webp', zoom: 1.5, origin: '45% 40%' },
    gallery: [
      {
        src: '/projects/voiture-autonome/voiture.webp',
        alt: {
          fr: "Le prototype : capteurs à ultrasons, écran LCD qui affiche les distances avant et arrière, shield moteur",
          en: 'The prototype: ultrasonic sensors, LCD showing front and rear distances, motor shield',
        },
      },
    ],
    summary: {
      fr: 'Une voiture miniature (Raspberry Pi + Arduino) qui mesure les obstacles autour d’elle et se stationne toute seule.',
      en: 'A miniature car (Raspberry Pi + Arduino) that measures the obstacles around it and parks itself.',
    },
    stack: ['Python', 'Raspberry Pi', 'Arduino', { fr: 'Capteurs à ultrasons', en: 'Ultrasonic sensors' }, { fr: 'Écran LCD', en: 'LCD display' }],
    links: [],
    context: {
      fr: 'Projet d’équipe au Collège de Maisonneuve : passer du code au monde réel en programmant une voiture miniature capable de détecter son environnement et de se garer sans intervention.',
      en: 'Team project at Collège de Maisonneuve: going from code to the real world by programming a miniature car that senses its surroundings and parks with no human input.',
    },
    role: {
      fr: "Membre d'une équipe de 4 personnes : développement en Python, intégration des capteurs et tests sur le prototype.",
      en: 'Member of a 4-person team: Python development, sensor integration and testing on the prototype.',
    },
    did: [
      {
        fr: 'Lecture de capteurs à ultrasons à l’avant et à l’arrière pour mesurer la distance aux obstacles',
        en: 'Reading front and rear ultrasonic sensors to measure the distance to obstacles',
      },
      {
        fr: 'Affichage des distances en temps réel sur un écran LCD, utile pour déboguer en roulant',
        en: 'Showing distances in real time on an LCD screen, handy for debugging while driving',
      },
      {
        fr: 'Logique de stationnement automatique en Python sur le Raspberry Pi',
        en: 'Automatic parking logic in Python on the Raspberry Pi',
      },
      {
        fr: 'Contrôle des moteurs avec un Arduino et son shield moteur, en communication avec le Raspberry Pi',
        en: 'Motor control with an Arduino and its motor shield, communicating with the Raspberry Pi',
      },
      {
        fr: 'Tests et ajustements sur le vrai prototype, en équipe',
        en: 'Testing and tuning on the real prototype, as a team',
      },
    ],
    learned: {
      fr: "Faire travailler deux cartes ensemble (Raspberry Pi et Arduino), et accepter que le matériel ne se comporte jamais exactement comme prévu : il faut mesurer, tester et ajuster. Et bien se coordonner à quatre sur le même code.",
      en: 'Getting two boards to work together (Raspberry Pi and Arduino), and accepting that hardware never behaves exactly as planned: you measure, test and adjust. And coordinating well with four people on the same code.',
    },
  },
  {
    slug: 'portfolio-auto-heberge',
    number: '004',
    name: { fr: 'Portfolio auto-hébergé', en: 'Self-hosted portfolio' },
    type: 'DevOps',
    typeKey: 'ops',
    rarity: { fr: 'Spéciale', en: 'Special' },
    holo: true,
    year: '2026',
    team: { fr: 'Solo', en: 'Solo' },
    status: { fr: 'Vous êtes dessus', en: "You're on it" },
    art: { glyph: '~$', from: '#1e1b4b', to: '#7c3aed' },
    cover: { src: '/projects/powered-by-raspberry-pi.webp', fit: 'contain', bg: '#ffffff', padding: '10%' },
    summary: {
      fr: 'Ce site, hébergé sur mon propre serveur Linux (Raspberry Pi) derrière Cloudflare Tunnel.',
      en: 'This site, hosted on my own Linux server (Raspberry Pi) behind Cloudflare Tunnel.',
    },
    stack: ['React', 'Express', 'Docker', 'Raspberry Pi', 'Linux', 'Vitest', 'Cloudflare Tunnel'],
    links: [{ label: { fr: 'Code sur GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Andyd201/Portfolio' }],
    context: {
      fr: "Plutôt qu'un hébergeur clé en main, j'ai voulu héberger mon site moi-même pour apprendre comment tout fonctionne, du serveur au nom de domaine.",
      en: 'Instead of a turnkey host, I wanted to host my site myself to learn how everything works, from the server to the domain name.',
    },
    role: {
      fr: 'Projet personnel : design, développement et administration du serveur.',
      en: 'Personal project: design, development and server administration.',
    },
    did: [
      { fr: 'Interface en React (Vite), bilingue français/anglais', en: 'React (Vite) interface, bilingual French/English' },
      { fr: 'Serveur Linux sur Raspberry Pi, avec le site dans un conteneur Docker', en: 'Linux server on a Raspberry Pi, with the site in a Docker container' },
      {
        fr: 'Petite API Express qui lit les stats du Pi en direct (temps allumé, température CPU, charge, mémoire), affichées en bas du site',
        en: 'Small Express API reading the Pi’s live stats (uptime, CPU temperature, load, memory), shown at the bottom of the site',
      },
      { fr: 'nginx sert le site et redirige /api vers l’API, le tout dans Docker Compose', en: 'nginx serves the site and proxies /api to the API, all in Docker Compose' },
      { fr: 'Exposition sécurisée avec Cloudflare Tunnel, sans ouvrir de ports', en: 'Secure exposure with Cloudflare Tunnel, no open ports' },
    ],
    learned: {
      fr: "Administrer un serveur Linux et mettre un site en ligne sans dépendre d'un hébergeur.",
      en: 'Administering a Linux server and putting a site online without relying on a host.',
    },
  },
]

export const journey = [
  {
    kind: 'work',
    period: { fr: '2024 → aujourd’hui', en: '2024 → present' },
    title: { fr: 'Gestionnaire web et médias sociaux', en: 'Web & social media manager' },
    place: 'Eyesight Collectibles, Montréal',
    points: [
      { fr: 'Développement et maintenance de la boutique WordPress/WooCommerce', en: 'Develop and maintain the WordPress/WooCommerce store' },
      { fr: 'Gestion des comptes de réseaux sociaux', en: 'Run the social media accounts' },
    ],
    project: 'eyesight-collectibles',
  },
  {
    kind: 'work',
    period: { fr: '2023 → aujourd’hui', en: '2023 → present' },
    title: { fr: 'Serveur', en: 'Server' },
    place: 'La Banquise, Montréal',
    points: [
      {
        fr: 'Service rapide et précis dans un restaurant ouvert 24 h sur 24 très achalandé : rigueur et calme sous pression',
        en: 'Fast, accurate service in a very busy 24/7 restaurant: rigor and composure under pressure',
      },
    ],
  },
  {
    kind: 'school',
    period: '2024 → 2027',
    title: {
      fr: "DEC en Techniques de l'informatique, développement d'applications",
      en: 'DEC in Computer Science Technology, application development',
    },
    place: 'Collège de Maisonneuve, Montréal',
    points: [{ fr: 'Diplôme prévu en 2027', en: 'Expected graduation: 2027' }],
  },
  {
    kind: 'school',
    period: '2026',
    title: 'Google AI Fundamentals',
    place: { fr: 'Coursera (en ligne)', en: 'Coursera (online)' },
    points: [],
  },
]

export const skills = [
  { key: 'front', name: 'Frontend', items: ['React', 'Vite', 'JavaScript', 'HTML/CSS'] },
  { key: 'back', name: 'Backend', items: ['Node.js', 'Express', 'Prisma', 'API REST', 'Vitest'] },
  { key: 'data', name: { fr: 'Données', en: 'Data' }, items: ['PostgreSQL', 'SQL'] },
  { key: 'ops', name: 'DevOps', items: ['Docker', 'Linux', 'Git/GitHub', 'GitHub Actions', 'Cloudflare Tunnel', 'Raspberry Pi'] },
  { key: 'lang', name: { fr: 'Autres langages', en: 'Other languages' }, items: ['Python', 'Kotlin'] },
  { key: 'cms', name: 'Web / CMS', items: ['WordPress', 'WooCommerce'] },
]

export const about = {
  paragraphs: [
    {
      fr: "Je suis étudiant en Techniques de l'informatique au Collège de Maisonneuve, au profil développement d'applications. Ce qui me motive, c'est de construire des choses qui servent pour vrai et de comprendre tout ce qui se passe, de l'interface jusqu'au serveur.",
      en: "I'm a Computer Science Technology student at Collège de Maisonneuve, in the application development program. What drives me is building things people actually use, and understanding everything that happens, from the interface down to the server.",
    },
    {
      fr: "Les cartes de collection sont aussi une passion : c'est de là que viennent mon travail chez Eyesight Collectibles et mon site Foreign Card TCG.",
      en: "Collectible cards are also a passion of mine: that's where my work at Eyesight Collectibles and my Foreign Card TCG site come from.",
    },
    {
      fr: "Je cherche un stage crédité à temps plein dès le 15 mars 2027, idéalement en développement web full-stack, et j'aimerais poursuivre dans le même domaine après mon DEC.",
      en: "I'm looking for a full-time credited internship starting March 15, 2027, ideally in full-stack web development, and I want to keep growing in that field after graduating.",
    },
  ],
}

export const ui = {
  nav: {
    collection: { fr: 'Collection', en: 'Collection' },
    journey: { fr: 'Parcours', en: 'Journey' },
    skills: { fr: 'Inventaire', en: 'Inventory' },
    about: { fr: 'À propos', en: 'About' },
    contact: { fr: 'Contact', en: 'Contact' },
  },
  langSwitch: { fr: 'EN', en: 'FR' },
  langSwitchLabel: { fr: 'Switch to English', en: 'Passer en français' },
  heroCtaProjects: { fr: 'Voir ma collection', en: 'See my collection' },
  heroCtaCv: { fr: 'Télécharger mon CV', en: 'Download my resume' },
  playerCard: { fr: 'Carte joueur', en: 'Player card' },
  collectionKicker: { fr: 'Set 2026', en: '2026 Set' },
  collectionTitle: { fr: 'Ma collection de projets', en: 'My project collection' },
  collectionIntro: {
    fr: 'Chaque carte est un projet réel. Cliquez pour voir les détails.',
    en: 'Every card is a real project. Click one to see the details.',
  },
  journeyKicker: { fr: 'Historique', en: 'History' },
  journeyTitle: { fr: 'Parcours', en: 'Journey' },
  work: { fr: 'Travail', en: 'Work' },
  school: { fr: 'Formation', en: 'Education' },
  seeProject: { fr: 'Voir la carte projet', en: 'See project card' },
  skillsKicker: { fr: 'Inventaire', en: 'Inventory' },
  skillsTitle: { fr: 'Compétences', en: 'Skills' },
  aboutKicker: { fr: 'Le joueur', en: 'The player' },
  aboutTitle: { fr: 'À propos', en: 'About' },
  contactKicker: { fr: 'Échange', en: 'Trade' },
  contactTitle: { fr: 'On se parle?', en: "Let's talk" },
  contactIntro: {
    fr: "Vous offrez un stage en développement à partir du 15 mars 2027? Je serais content d'en discuter.",
    en: "Offering a development internship starting March 15, 2027? I'd be glad to talk.",
  },
  writeMe: { fr: 'M’écrire', en: 'Email me' },
  mailSubject: { fr: 'Stage – Andy Douangpanya', en: 'Internship – Andy Douangpanya' },
  server: {
    online: { fr: 'En ligne', en: 'Online' },
    uptime: { fr: 'Allumé depuis', en: 'Up for' },
    temp: { fr: 'Température CPU', en: 'CPU temp' },
    load: { fr: 'Charge', en: 'Load' },
    memory: { fr: 'Mémoire', en: 'Memory' },
    days: { fr: 'j', en: 'd' },
  },
  footerHost: {
    fr: 'Ce site tourne sur un Raspberry Pi à Montréal, derrière Cloudflare Tunnel.',
    en: 'This site runs on a Raspberry Pi in Montréal, behind Cloudflare Tunnel.',
  },
  context: { fr: 'Contexte', en: 'Context' },
  gallery: { fr: 'Captures d’écran', en: 'Screenshots' },
  myRole: { fr: 'Mon rôle', en: 'My role' },
  whatIDid: { fr: 'Ce que j’ai fait', en: 'What I did' },
  tech: { fr: 'Technologies', en: 'Tech stack' },
  learned: { fr: 'Ce que j’ai appris', en: 'What I learned' },
  back: { fr: '← Retour à la collection', en: '← Back to collection' },
  prev: { fr: 'Carte précédente', en: 'Previous card' },
  next: { fr: 'Carte suivante', en: 'Next card' },
  year: { fr: 'Année', en: 'Year' },
  team: { fr: 'Équipe', en: 'Team' },
  status: { fr: 'Statut', en: 'Status' },
  notFound: { fr: 'Cette carte n’existe pas dans la collection.', en: "This card isn't in the collection." },
}
