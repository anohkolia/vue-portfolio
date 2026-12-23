// Portfolio content (English) — mirror of portfolio.fr.js.

export const profile = {
  firstName: 'Kolia',
  lastName: 'ANOH',
  role: 'Front-end Web Development | Vibe Coding',
  availability: 'Seeking an internship | apprenticeship',
  bio: "Web development student passionate about digital technology and innovative tech. I'm looking for an internship or apprenticeship to strengthen my skills while contributing to real-world projects.",
  location: 'Rennes, France',
  locationUrl: 'https://maps.google.com/?q=Rennes',
  phone: '+33765806915',
  phoneLabel: '+33 7 65 80 69 15',
  email: 'contact.anohkolia@gmail.com',
}

// Leave `url` empty to hide the link (e.g. Facebook: add your page URL to show it).
export const socials = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/kolia-anoh', icon: 'bi bi-linkedin', handle: 'in/kolia-anoh' },
  { name: 'GitHub', url: 'https://github.com/anohkolia', icon: 'bi bi-github', handle: '@anohkolia' },
  { name: 'Facebook', url: '', icon: 'bi bi-facebook', handle: '' },
].filter((social) => social.url)

export const navItems = [
  { id: 'about', label: 'About', icon: 'bi bi-person' },
  { id: 'skill', label: 'Skills', icon: 'bi bi-stars' },
  { id: 'project', label: 'Projects', icon: 'bi bi-laptop' },
  { id: 'experience', label: 'Experience', icon: 'bi bi-patch-check' },
  { id: 'formation', label: 'Education', icon: 'bi bi-mortarboard' },
  { id: 'hobbie', label: 'Hobbies', icon: 'bi bi-emoji-smile' },
  { id: 'contact', label: 'Contact', icon: 'bi bi-envelope-at' },
]

// `brand` = brand icon (simple-icons, see src/data/brandIcons.js); `icon` = Bootstrap Icons fallback.
export const skillCategories = [
  {
    title: 'Front-end',
    icon: 'bi bi-window-sidebar',
    skills: [
      { name: 'HTML5', brand: 'html5', color: '#F06529', desc: 'Semantic structure' },
      { name: 'CSS3', brand: 'css', color: '#3B9AE1', desc: 'Layout & animations' },
      { name: 'JavaScript', brand: 'javascript', color: '#F7DF1E', desc: 'Interactivity' },
      { name: 'Tailwind CSS', brand: 'tailwindcss', color: '#38BDF8', desc: 'Utility-first CSS' },
      { name: 'Vue.js', brand: 'vuedotjs', color: '#4FC08D', desc: 'Front-end framework' },
      { name: 'Nuxt.js', brand: 'nuxt', color: '#00DC82', desc: 'Vue.js framework' },
    ],
  },
  {
    title: 'Back-end',
    icon: 'bi bi-hdd-stack',
    skills: [
      { name: 'PHP', brand: 'php', color: '#8F93D2', desc: 'Server-side programming' },
      { name: 'Laravel', brand: 'laravel', color: '#FF4C3F', desc: 'PHP framework' },
      { name: 'Java', brand: 'openjdk', color: '#F29111', desc: 'Robust applications' },
      { name: 'Python', brand: 'python', color: '#5A9FD4', desc: 'Scripting & data' },
      { name: 'MySQL', brand: 'mysql', color: '#5D9BD1', desc: 'Databases' },
    ],
  },
  {
    title: 'Tools & methods',
    icon: 'bi bi-tools',
    skills: [
      { name: 'Git', brand: 'git', color: '#F05032', desc: 'Version control' },
      { name: 'GitHub', brand: 'github', color: '#F8FAFC', desc: 'Collaboration' },
      { name: 'GitLab', brand: 'gitlab', color: '#FC6D26', desc: 'CI/CD' },
      { name: 'Trello', brand: 'trello', color: '#3D9BE9', desc: 'Project management' },
    ],
  },
  {
    title: 'Professional skills',
    icon: 'bi bi-briefcase-fill',
    skills: [
      { name: 'Flow and inventory management', icon: 'bi bi-box-seam-fill', color: '#F59E0B', desc: 'Receiving and checking goods' },
      { name: 'Compliance with standards', icon: 'bi bi-shield-check', color: '#34D399', desc: 'Hygiene, cleanliness and safety in food processing and catering' },
      { name: 'Organization and time management', icon: 'bi bi-clock-history', color: '#60A5FA', desc: 'Prioritization and planning' },
      { name: 'Meeting delivery deadlines', icon: 'bi bi-truck', color: '#F472B6', desc: 'Punctuality and reliability' },
      { name: 'Customer service and sales', icon: 'bi bi-people-fill', color: '#A78BFA', desc: 'Interpersonal skills and advice' },
      { name: 'Versatility and adaptability', icon: 'bi bi-arrow-repeat', color: '#22D3EE', desc: 'Thriving across diverse industries' },
      { name: 'Light vehicle driving (category B)', icon: 'bi bi-car-front-fill', color: '#FB7185', desc: 'Urban and rural driving' },
    ],
  },
  {
    title: 'Design & graphics',
    icon: 'bi bi-palette',
    skills: [
      { name: 'Photoshop', icon: 'bi bi-brush-fill', color: '#31A8FF', desc: 'Image editing' },
      { name: 'Illustrator', icon: 'bi bi-vector-pen', color: '#FF9A00', desc: 'Vector design' },
      { name: 'Canva', icon: 'bi bi-palette-fill', color: '#00C4CC', desc: 'Quick design' },
      { name: 'Photopea', brand: 'photopea', color: '#2FB3A3', desc: 'Online editor' },
    ],
  },
]

export const softSkills = [
  { name: 'Team spirit', icon: 'bi bi-people-fill' },
  { name: 'Motivation', icon: 'bi bi-lightning-charge-fill' },
  { name: 'Active listening', icon: 'bi bi-ear-fill' },
  { name: 'Respect', icon: 'bi bi-heart-fill' },
  { name: 'Dependability', icon: 'bi bi-check-circle-fill' },
]

// `image` (optional): project screenshot, e.g. import typekeyShot from '@/assets/projects/typekey.png?w=1200&format=webp'
export const projectsWeb = [
  {
    id: 'typekey',
    title: 'TypeKey',
    description:
      'Interactive typing speed test platform. Test your typing speed in real time and improve your performance.',
    technologies: ['Vue.js', 'Tailwind CSS', 'JavaScript', 'Vite'],
    url: 'https://typekey.netlify.app',
    color: '#FF6B6B',
    icon: 'bi bi-keyboard-fill',
    features: ['Timed typing tests', 'Real-time statistics', 'Responsive interface'],
  },
  {
    id: 'amirevent',
    title: 'AmirEvent',
    description:
      'Private event management app for a nonprofit: create, purchase, share and manage events.',
    technologies: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    url: 'https://amirevent.netlify.app',
    color: '#4FC08D',
    icon: 'bi bi-calendar-event',
    features: ['Event creation', 'Attendee management', 'Ticket purchasing'],
  },
]

export const experiences = [
  {
    id: 1,
    title: 'Receiving operator',
    company: 'SODÉBO EtS SOFRESH, Montaigu-Vendée',
    content: [
      'Receiving semi-finished and finished products and raw materials',
      'Unpacking received products and materials',
      'Operating a ride-on forklift — CACES 1 & 3 certifications',
      'Storing and handling products and materials',
    ],
    technologies: ['CACES 1 & 3'],
    date: 'April — June 2026',
    type: 'work',
  },
  {
    id: 2,
    title: 'Versatile employee — Retail — Food service',
    company: 'Boulangerie Augustin, Cesson Les Longs Champs',
    content: [
      'Managing the shop and selling shelf products, serving customers',
      'Taking and preparing orders, deliveries',
      'Inventory of stocked items',
      'Maintaining the shop and keeping the retail area clean',
    ],
    technologies: [],
    date: 'August 2024 — April 2026',
    type: 'work',
  },
  {
    id: 3,
    title: 'Agile team project',
    company: 'University of Rennes',
    content:
      'Design and development of an application to analyze and present statistics on French fuel stations.',
    technologies: ['Java', 'Swing', 'GitLab', 'Trello'],
    date: 'February — May 2025',
    type: 'project',
  },
  {
    id: 4,
    title: "Bachelor's capstone project",
    company: "Virtual University of Côte d'Ivoire",
    content: 'Design and development of a community management portal.',
    technologies: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'PHP', 'MySQL', 'GitHub'],
    date: 'June — September 2023',
    type: 'project',
  },
  {
    id: 5,
    title: 'Freelance',
    company: 'Self-employed',
    content: [
      'Operating system installation and IT maintenance',
      'Office software training (Word, Excel, PowerPoint)',
      'Writing and processing documents, scanning, printing',
      'Community management (creating and managing Facebook pages)',
      'Graphic design for businesses and individuals (logos, badges, flyers)',
    ],
    technologies: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Photopea', 'Microsoft Office'],
    date: '2022 — 2023',
    type: 'work',
  },
]

export const formations = [
  {
    id: 1,
    title: "Second year — ISTN bachelor's degree",
    school: 'University of Rennes 1',
    content: 'Computer Science, Sciences and Technologies of the Digital',
    date: '2023 — 2024',
    icon: 'bi bi-mortarboard-fill',
  },
  {
    id: 2,
    title: 'Certification',
    school: "Virtual University of Côte d'Ivoire",
    content: 'Web and Mobile Development',
    date: '2023',
    icon: 'bi bi-patch-check-fill',
  },
  {
    id: 3,
    title: 'Bachelor’s degree in Computer Science and Digital Sciences',
    school: "Virtual University of Côte d'Ivoire",
    content: 'Specialization: Application Development and e-Services',
    date: '2020 — 2023',
    icon: 'bi bi-mortarboard-fill',
  },
  {
    id: 4,
    title: 'Baccalaureate, Science series D',
    school: 'Collège Moderne CHRIST-ROI, Bonoua (Côte d’Ivoire)',
    content: '',
    date: '2019 — 2020',
    icon: 'bi bi-award-fill',
  },
]

export const hobbies = [
  {
    id: 1,
    title: 'Computing',
    content: 'Using computer tools and keeping up with technology.',
    icon: 'bi bi-pc-display-horizontal',
  },
  {
    id: 2,
    title: 'VibeCoding',
    content: 'Exploring projects and prototypes built with generative AI tools.',
    icon: 'bi bi-code-slash',
  },
  {
    id: 3,
    title: 'Swimming',
    content: 'Regular swimming to stay fit and build endurance.',
    icon: 'bi bi-water',
  },
  {
    id: 4,
    title: 'Trading',
    content: 'Following educational content to learn how to read charts and analyze the market.',
    icon: 'bi bi-graph-up-arrow',
  },
]
