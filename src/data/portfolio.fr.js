// Contenu du portfolio — modifiez ce fichier pour mettre à jour le site
// sans toucher aux composants.

export const profile = {
  firstName: 'Kolia',
  lastName: 'ANOH',
  role: 'Développement Web Front | Vibe Coding',
  availability: "En recherche de stage | alternance",
  bio: "Étudiant en développement web passionné par le numérique et les technologies innovantes. Je recherche un stage ou une alternance pour renforcer mes compétences tout en contribuant à des projets concrets.",
  location: 'Rennes, France',
  locationUrl: 'https://maps.google.com/?q=Rennes',
  phone: '+33765806915',
  phoneLabel: '+33 7 65 80 69 15',
  email: 'contact.anohkolia@gmail.com',
}

// Laisser `url` vide masque le lien (ex. Facebook : ajoutez l'URL de votre page pour l'afficher).
export const socials = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/kolia-anoh', icon: 'bi bi-linkedin', handle: 'in/kolia-anoh' },
  { name: 'GitHub', url: 'https://github.com/anohkolia', icon: 'bi bi-github', handle: '@anohkolia' },
  { name: 'Facebook', url: '', icon: 'bi bi-facebook', handle: '' },
].filter((social) => social.url)

export const navItems = [
  { id: 'about', label: 'À propos', icon: 'bi bi-person' },
  { id: 'skill', label: 'Compétences', icon: 'bi bi-stars' },
  { id: 'project', label: 'Projets', icon: 'bi bi-laptop' },
  { id: 'experience', label: 'Expérience', icon: 'bi bi-patch-check' },
  { id: 'formation', label: 'Formation', icon: 'bi bi-mortarboard' },
  { id: 'hobbie', label: 'Hobbies', icon: 'bi bi-emoji-smile' },
  { id: 'contact', label: 'Contact', icon: 'bi bi-envelope-at' },
]

// `brand` = icône de marque (simple-icons, voir src/data/brandIcons.js) ; `icon` = repli Bootstrap Icons.
export const skillCategories = [
  {
    title: 'Front-end',
    icon: 'bi bi-window-sidebar',
    skills: [
      { name: 'HTML5', brand: 'html5', color: '#F06529', desc: 'Structure sémantique' },
      { name: 'CSS3', brand: 'css', color: '#3B9AE1', desc: 'Mise en page & animations' },
      { name: 'JavaScript', brand: 'javascript', color: '#F7DF1E', desc: 'Interactivité' },
      { name: 'TypeScript strict', brand: 'typescript', color: '#3178C6', desc: 'Typage & robustesse' },
      { name: 'Tailwind CSS', brand: 'tailwindcss', color: '#38BDF8', desc: 'CSS utilitaire' },
      { name: 'Vue 3', brand: 'vuedotjs', color: '#4FC08D', desc: 'Composition API & SSR' },
      { name: 'Nuxt 3', brand: 'nuxt', color: '#00DC82', desc: 'Layers, SSR/SPA & Nitro' },
      //{ name: 'Pinia', brand: 'pinia', color: '#FFD859', desc: "Gestion d'état" },
      //{ name: 'Vue Router', icon: 'bi bi-signpost-split-fill', color: '#4FC08D', desc: 'Routage & gardes' },
      //{ name: 'Vite', brand: 'vite', color: '#646CFF', desc: 'Build & développement' },
      //{ name: 'PrimeVue 4', brand: 'primevue', color: '#10B981', desc: 'Design system & thème' },
      //{ name: 'Chart.js', brand: 'chartdotjs', color: '#FF6384', desc: 'Data visualisation' },
      //{ name: 'i18n', icon: 'bi bi-translate', color: '#38BDF8', desc: 'Internationalisation FR/EN' },
    ],
  },
  {
    title: 'Web & sécurité',
    icon: 'bi bi-shield-lock-fill',
    skills: [
      { name: 'PWA / Service Worker / Workbox', icon: 'bi bi-cloud-arrow-down-fill', color: '#22D3EE', desc: 'Cache hors ligne & synchronisation' },
      { name: 'IndexedDB', icon: 'bi bi-database-fill', color: '#F59E0B', desc: 'Stockage local & file de synchro' },
      { name: 'WebSocket (Echo / Reverb)', icon: 'bi bi-broadcast', color: '#34D399', desc: 'Mises à jour temps réel' },
      { name: 'Web Push (VAPID)', icon: 'bi bi-bell-fill', color: '#60A5FA', desc: 'Notifications push' },
      //{ name: 'Stripe (Elements / Connect)', brand: 'stripe', color: '#635BFF', desc: 'Paiements & marketplace' },
      { name: 'JWT / OAuth / TOTP', icon: 'bi bi-shield-lock-fill', color: '#F472B6', desc: 'Auth, refresh & 2FA' },
      { name: 'CSP & en-têtes', icon: 'bi bi-shield-fill-check', color: '#FB7185', desc: 'Sécurité navigateur' },
      //{ name: 'RBAC', icon: 'bi bi-person-badge-fill', color: '#A78BFA', desc: '4 rôles & gardes de routes' },
    ],
  },
  {
    title: 'Back-end',
    icon: 'bi bi-hdd-stack',
    skills: [
      { name: 'PHP', brand: 'php', color: '#8F93D2', desc: 'Programmation serveur' },
      { name: 'Laravel', brand: 'laravel', color: '#FF4C3F', desc: 'Framework PHP' },
      { name: 'Java', brand: 'openjdk', color: '#F29111', desc: 'Applications robustes' },
      { name: 'Python', brand: 'python', color: '#5A9FD4', desc: 'Scripting & data' },
      { name: 'MySQL', brand: 'mysql', color: '#5D9BD1', desc: 'Bases de données' },
    ],
  },
  {
    title: 'Qualité & DevOps',
    icon: 'bi bi-clipboard2-check-fill',
    skills: [
      { name: 'Vitest', brand: 'vitest', color: '#729B1B', desc: 'Tests unitaires' },
      { name: 'Playwright', icon: 'bi bi-window-stack', color: '#2EAD33', desc: 'Tests end-to-end' },
      { name: 'axe-core', icon: 'bi bi-universal-access-circle', color: '#A78BFA', desc: "Audits d'accessibilité" },
      { name: 'GitHub Actions', brand: 'githubactions', color: '#2088FF', desc: 'CI/CD & qualité' },
      //{ name: 'Sentry', brand: 'sentry', color: '#8B5CF6', desc: "Suivi d'erreurs" },
      { name: 'Cloudflare Workers', brand: 'cloudflareworkers', color: '#F38020', desc: 'Déploiement edge' },
      { name: 'Wrangler', icon: 'bi bi-terminal-fill', color: '#F59E0B', desc: 'CLI & environnements' },
      { name: 'npm workspaces', brand: 'npm', color: '#CB3837', desc: 'Monorepo & dépendances' },
      { name: 'Git (PR, branches)', brand: 'git', color: '#F05032', desc: 'Revue & collaboration' },
    ],
  },
  {
    title: 'Outils & méthodes',
    icon: 'bi bi-tools',
    skills: [
      { name: 'Git', brand: 'git', color: '#F05032', desc: 'Contrôle de version' },
      { name: 'GitHub', brand: 'github', color: '#F8FAFC', desc: 'Collaboration' },
      { name: 'GitLab', brand: 'gitlab', color: '#FC6D26', desc: 'CI/CD' },
      { name: 'Trello', brand: 'trello', color: '#3D9BE9', desc: 'Gestion de projet' },
    ],
  },
  {
    title: 'IA & outils',
    icon: 'bi bi-cpu-fill',
    skills: [
      { name: 'Claude Code', brand: 'claude', color: '#D97757', desc: 'Développement augmenté par IA' },
      { name: 'HyperFrames', icon: 'bi bi-film', color: '#34D399', desc: 'Motion design HTML → MP4' },
      { name: 'GSAP', brand: 'greensock', color: '#88CE02', desc: 'Animations & timelines' },
      { name: 'TTS & musique générative', icon: 'bi bi-soundwave', color: '#A78BFA', desc: 'Voix off, SFX & prompt engineering' },
    ],
  },
  {
    title: 'Design & graphisme',
    icon: 'bi bi-palette',
    skills: [
      { name: 'Photoshop', icon: 'bi bi-brush-fill', color: '#31A8FF', desc: "Retouche d'images" },
      { name: 'Illustrator', icon: 'bi bi-vector-pen', color: '#FF9A00', desc: 'Création vectorielle' },
      { name: 'Canva', icon: 'bi bi-palette-fill', color: '#00C4CC', desc: 'Design rapide' },
      { name: 'Photopea', brand: 'photopea', color: '#2FB3A3', desc: 'Éditeur en ligne' },
    ],
  },
  {
    title: 'Compétences professionnelles',
    icon: 'bi bi-briefcase-fill',
    skills: [
      { name: 'Gestion des flux et des stocks', icon: 'bi bi-box-seam-fill', color: '#F59E0B', desc: 'Réception, contrôle des marchandises' },
      { name: 'Respect des normes', icon: 'bi bi-shield-check', color: '#34D399', desc: "Hygiène, propreté et sécurité en milieu agroalimentaire et restauration" },
      { name: 'Organisation et gestion du temps', icon: 'bi bi-clock-history', color: '#60A5FA', desc: 'Priorités et planification' },
      { name: 'Respect des délais de livraison', icon: 'bi bi-truck', color: '#F472B6', desc: 'Ponctualité et fiabilité' },
      { name: 'Accueil client et vente', icon: 'bi bi-people-fill', color: '#A78BFA', desc: 'Aisance relationnelle et conseil' },
      { name: 'Polyvalence et adaptabilité', icon: 'bi bi-arrow-repeat', color: '#22D3EE', desc: 'Évoluer dans des secteurs variés' },
      { name: 'Conduite de véhicule léger (VL)', icon: 'bi bi-car-front-fill', color: '#FB7185', desc: 'En milieu urbain et rural' },
    ],
  },
]

// Compétences IA valorisées : deux retours d'expérience concrets, affichés dans la section Compétences.
export const aiHighlights = [
  {
    id: 'claude-code',
    title: 'Développement augmenté par IA (Claude Code)',
    icon: 'bi bi-robot',
    color: '#D97757',
    points: [
      "Pilotage d'un agent de code sur un projet de ~39k lignes : rédaction de specs/cahiers des charges (plan.md, SPEC.md), découpage en tâches, itérations guidées par les tests.",
      "Mise en place d'un workflow de skills/agents (revue de code, TDD, Playwright, sécurité Laravel) et d'une boucle spec → implémentation → revue → tests.",
      'Revue critique du code généré et arbitrages techniques (ex. : CSP en Report-Only avant enforcement, fuseau, cache SWR).',
    ],
  },
  {
    id: 'media-ai',
    title: 'IA générative pour la production multimédia',
    icon: 'bi bi-camera-reels-fill',
    color: '#A78BFA',
    points: [
      '11 projets vidéo HTML/CSS/GSAP rendus en MP4 avec HyperFrames, storyboards et directions artistiques rédigés en amont.',
      'Voix off TTS (Kokoro), musique et SFX (HeyGen), calage au beat, contrôle qualité frame par frame, normes audio (LUFS), zones sûres TikTok/Reels.',
      'Compétences : motion design programmatique, prompt engineering multimodal, direction artistique, storytelling produit — un vrai différenciateur pour une équipe front/marketing.',
    ],
  },
]

export const softSkills = [
  { name: "Esprit d'équipe", icon: 'bi bi-people-fill' },
  { name: 'Motivation', icon: 'bi bi-lightning-charge-fill' },
  { name: 'Écoute active', icon: 'bi bi-ear-fill' },
  { name: 'Respect', icon: 'bi bi-heart-fill' },
  { name: 'Sérieux', icon: 'bi bi-check-circle-fill' },
]

// `image` (optionnel) : capture d'écran du projet, ex. import typekeyShot from '@/assets/projects/typekey.png?w=1200&format=webp'
export const projectsWeb = [
  {
    id: 'billetland',
    title: 'Billetland',
    description:
      "Plateforme de billetterie événementielle en production : achat, revente et gestion d'événements pour le grand public et les organisateurs.",
    technologies: ['Vue 3', 'Nuxt 3', 'TypeScript', 'Pinia', 'PrimeVue 4', 'Tailwind CSS', 'Stripe', 'Cloudflare Workers'],
    url: 'https://www.billetland.events',
    color: '#00DC82',
    icon: 'bi bi-ticket-perforated-fill',
    features: ['Billetterie en ligne et paiement sécurisé', 'Portail organisateur et back-office', 'PWA hors ligne et notifications push'],
  },
  {
    id: 'typekey',
    title: 'TypeKey',
    description:
      'Plateforme interactive de test de vitesse de frappe. Testez votre vitesse de dactylographie en temps réel et améliorez vos performances.',
    technologies: ['Vue.js', 'Tailwind CSS', 'JavaScript', 'Vite'],
    url: 'https://typekey.netlify.app',
    color: '#FF6B6B',
    icon: 'bi bi-keyboard-fill',
    features: ['Tests de frappe chronométrés', 'Statistiques en temps réel', 'Interface réactive'],
  },
  {
    id: 'amirevent',
    title: 'AmirEvent',
    description:
      "Application privée de gestion d'événements pour une association : créer, acheter, partager et gérer des événements.",
    technologies: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    url: 'https://amirevent.netlify.app',
    color: '#4FC08D',
    icon: 'bi bi-calendar-event',
    features: ["Création d'événements", 'Gestion des participants', 'Achat de billets'],
  },
]

export const experiences = [
  {
    id: 6,
    title: 'Billetland — Plateforme de billetterie événementielle en production',
    company: 'Projet personnel · billetland.events',
    url: 'https://billetland.events',
    content: [
      'Architecture : conçu 2 applications Nuxt 3 (site public SSR/SWR et portail organisateur avec back-office) partageant un socle commun via un Nuxt Layer — ~39 000 lignes de TS/Vue, 169 composants, 30+ composables.',
      "UI & accessibilité : design system sur mesure (thème PrimeVue forké, tokens HSL, dark mode), responsive mobile-first, i18n FR/EN, accessibilité vérifiée (ARIA, navigation clavier, prefers-reduced-motion, audits axe-core).",
      'Sécurité & authentification : JWT access en mémoire + refresh token en cookie httpOnly via proxy Nitro (refresh silencieux mutualisé sur 401), OAuth Google, 2FA TOTP, RBAC 4 rôles avec gardes de routes.',
      'PWA & mode hors ligne : service worker Workbox avec stratégies de cache par ressource, scan de QR codes sans réseau sur IndexedDB (empreintes SHA-256, file de synchronisation différée), notifications Web Push (VAPID).',
      'Temps réel & paiement : mises à jour du dashboard en direct via Laravel Echo/Reverb (sans polling) ; intégration Stripe (Elements/Connect) et mobile money.',
      'Qualité : CI GitHub Actions (Vitest, typecheck vue-tsc, builds de production), 36 specs Playwright (~100 tests) couvrant achat, revente et back-office, suivi d’erreurs Sentry.',
      'Performance & SEO : cache SWR, sitemap dynamique, robots/canonical, images AVIF/WebP, polices auto-hébergées, déploiement Cloudflare Workers avec en-têtes de sécurité (HSTS, CSP en déploiement progressif).',
      'IA & motion design : développement assisté par IA (Claude Code : specs, découpage, revue critique, validation par tests) et production de 11 projets vidéo motion design codés en HTML/GSAP → MP4 (voix off TTS, musique/SFX IA).',
    ],
    technologies: ['Vue 3', 'Nuxt 3', 'TypeScript strict', 'Pinia', 'PrimeVue 4', 'Tailwind CSS', 'Vitest', 'Playwright', 'Cloudflare Workers'],
    date: "2026 — aujourd'hui",
    type: 'project',
  },
  {
    id: 1,
    title: 'Opérateur réception',
    company: 'SODÉBO EtS SOFRESH, Montaigu-Vendée',
    content: [
      'Réception de produits semi-finis ou finis et de matières premières',
      'Décartonage des produits et matières réceptionnés',
      'Conduite de chariot élévateur porté — CACES 1 & 3',
      'Stockage et manutention des produits et matières',
    ],
    technologies: ['CACES 1 & 3'],
    date: 'Avril — juin 2026',
    type: 'work',
  },
  {
    id: 2,
    title: 'Employé polyvalent — Vente — Restauration',
    company: 'Boulangerie Augustin, Cesson Les Longs Champs',
    content: [
      'Gestion de la boutique et vente des articles en rayon, accueil de la clientèle',
      'Prise et préparation de commandes, livraison',
      'Inventaire des articles en stock',
      "Tenue de la boutique et maintien de la propreté de l'espace commercial",
    ],
    date: 'Août 2024 — avril 2026',
    type: 'work',
  },
  {
    id: 3,
    title: 'Projet agile (en équipe)',
    company: 'Université de Rennes',
    content:
      "Conception et développement d'une application permettant d'analyser et de présenter des statistiques sur les stations-service françaises.",
    technologies: ['Java', 'Swing', 'GitLab', 'Trello'],
    date: 'Février — mai 2025',
    type: 'project',
  },
  {
    id: 4,
    title: 'Projet de soutenance de licence',
    company: "Université Virtuelle de Côte d'Ivoire",
    content: "Conception et développement d'un portail de gestion d'une communauté.",
    technologies: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'PHP', 'MySQL', 'GitHub'],
    date: 'Juin — septembre 2023',
    type: 'project',
  },
  {
    id: 5,
    title: 'Freelance',
    company: 'Indépendant',
    content: [
      "Installation de systèmes d'exploitation, maintenance informatique",
      'Formation aux logiciels bureautiques (Word, Excel, PowerPoint)',
      'Rédaction et traitement de documents, numérisation, impression',
      'Community management (création et gestion de pages Facebook)',
      'Conception graphique pour entreprises et particuliers (logos, badges, flyers)',
    ],
    technologies: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Photopea', 'Microsoft Office'],
    date: '2022 — 2023',
    type: 'work',
  },
]

export const formations = [
  {
    id: 1,
    title: 'Licence 2 en ISTN',
    school: 'Université de Rennes 1',
    content: 'Informatique, Sciences et Technologies du Numérique',
    date: '2023 — 2024',
    icon: 'bi bi-mortarboard-fill',
  },
  {
    id: 2,
    title: 'Certification',
    school: "Université Virtuelle de Côte d'Ivoire",
    content: 'Développement Web et Mobile',
    date: '2023',
    icon: 'bi bi-patch-check-fill',
  },
  {
    id: 3,
    title: 'Licence en Informatique et Sciences du Numérique',
    school: "Université Virtuelle de Côte d'Ivoire",
    content: "Spécialité : Développement d'applications et e-Services",
    date: '2020 — 2023',
    icon: 'bi bi-mortarboard-fill',
  },
  {
    id: 4,
    title: 'Baccalauréat série D',
    school: 'Collège Moderne CHRIST-ROI, Bonoua (CI)',
    content: '',
    date: '2019 — 2020',
    icon: 'bi bi-award-fill',
  },
]

export const hobbies = [
  {
    id: 1,
    title: 'Informatique',
    content: "Manipulation d'outils informatiques et veille régulière sur les technologies.",
    icon: 'bi bi-pc-display-horizontal',
  },
  {
    id: 2,
    title: 'VibeCoding',
    content: "Exploration de projets et de prototypes créés avec des outils d'IA générative.",
    icon: 'bi bi-code-slash',
  },
  {
    id: 3,
    title: 'Natation',
    content: 'Pratique régulière de la natation pour entretenir la condition physique et l’endurance.',
    icon: 'bi bi-water',
  },
  {
    id: 4,
    title: 'Trading',
    content: "Suivi de contenus éducatifs pour apprendre à lire les courbes et analyser le marché.",
    icon: 'bi bi-graph-up-arrow',
  },
]
