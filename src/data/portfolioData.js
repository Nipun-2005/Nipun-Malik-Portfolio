import f1NexusInterfaceImg from '../assets/f1-nexus-interface.jpg';
import f1NexusMainImg from '../assets/f1-nexus-main.jpg';

/**
 * Central portfolio configuration.
 * Keep personal profile, skills, projects, contact links, and resume path easy to update here.
 */

export const PERSONAL_INFO = {
  name: 'Nipun Malik',
  initials: 'NM',
  role: 'Aspiring Software Developer',
  education: {
    degree: 'B.Tech in Information Technology',
    institution: 'ABES Engineering College, Ghaziabad, India',
    shortInstitution: 'ABES Engineering College',
  },
  heroIntro:
    'Building modern, responsive web applications while strengthening my foundation in backend engineering, REST APIs, and AI-powered software.',
  aboutParagraphs: [
    "I'm Nipun Malik, a B.Tech Information Technology student at ABES Engineering College, Ghaziabad, India, with a strong interest in software development and full-stack engineering.",
    'I enjoy working across the stack — writing core logic in Java and JavaScript, crafting responsive user interfaces with React.js, building backend services and REST APIs with Node.js, Express.js, and Spring Boot, and exploring practical AI-powered applications.',
  ],
};

export const RESUME_CONFIG = {
  // Place your resume PDF inside the `public/` folder with this exact filename:
  // e.g. public/Nipun_Malik_Resume.pdf
  filePath: '/Nipun_Malik_Resume.pdf',
  downloadFileName: 'Nipun_Malik_Resume.pdf',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_GROUPS = [
  {
    id: 'programming',
    category: 'Programming',
    accent: 'from-blue-500/20 to-cyan-400/20 border-blue-400/30 text-cyan-300',
    items: ['Java', 'JavaScript'],
    summary: 'Core object-oriented programming, problem solving, and modern ES6+ application logic.',
  },
  {
    id: 'frontend',
    category: 'Frontend',
    accent: 'from-cyan-400/20 to-indigo-500/20 border-cyan-400/30 text-sky-300',
    items: ['React.js', 'HTML', 'CSS'],
    summary: 'Component-driven SPAs, semantic markup, responsive layouts, and modern UI styling.',
  },
  {
    id: 'backend',
    category: 'Backend',
    accent: 'from-purple-500/20 to-blue-500/20 border-purple-400/30 text-purple-300',
    items: ['Node.js', 'Express.js', 'Spring Boot'],
    summary: 'Server-side routing, middleware, layered backend architecture, and API services.',
  },
  {
    id: 'database',
    category: 'Database',
    accent: 'from-indigo-500/20 to-violet-500/20 border-indigo-400/30 text-indigo-300',
    items: ['MySQL', 'MongoDB'],
    summary: 'Relational schema design and SQL queries alongside document-based MongoDB modeling.',
  },
  {
    id: 'tools',
    category: 'Tools',
    accent: 'from-sky-500/20 to-purple-500/20 border-sky-400/30 text-sky-300',
    items: ['Git', 'GitHub', 'Vite'],
    summary: 'Version control, repository collaboration, and fast frontend bundling.',
  },
  {
    id: 'other',
    category: 'Other',
    accent: 'from-violet-500/20 to-cyan-400/20 border-violet-400/30 text-violet-300',
    items: ['REST APIs', 'JWT', 'OpenAI API', 'Chart.js'],
    summary: 'API integration, token-based authentication, AI workflows, and interactive data charts.',
  },
];

export const PROJECTS = [
  {
    id: 'f1-nexus-ai',
    featured: true,
    title: 'F1 Nexus AI',
    completion: 'June 2026',
    category: 'Full-Stack AI-Powered Formula 1 Web Application',
    description:
      'A full-stack Formula 1 platform featuring real-time data integration, AI-powered insights, and a matte carbon-fiber-inspired dark interface.',
    features: [
      'F1 News AI Summarizer using OpenAI',
      'Driver telemetry comparison using Chart.js',
      'AI-powered Formula 1 chatbot',
      'FIA Rules Explainer',
      'JWT authentication and protected routes',
      'MongoDB database',
      'Admin telemetry dashboard',
    ],
    techStack: [
      'React (Vite)',
      'React Router',
      'Framer Motion',
      'Chart.js',
      'Vanilla CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'JWT',
      'RapidAPI',
      'OpenAI GPT-3.5-Turbo',
    ],
    githubUrl: 'https://github.com/Nipun-2005/f1-nexus-ai',
    githubLabel: 'View Repository',
    screenshots: [
      {
        id: 'f1-main-interface',
        src: f1NexusMainImg,
        caption: 'F1 Nexus AI – Main Interface',
        alt: 'F1 Nexus AI main interface featuring the hero banner, navigation bar, and telemetry actions',
      },
      {
        id: 'f1-project-interface',
        src: f1NexusInterfaceImg,
        caption: 'F1 Nexus AI – Project Interface',
        alt: 'F1 Nexus AI project interface showing the Race Calendar and Scuderia Ferrari Constructor Focus panels',
      },
    ],
  },
  {
    id: 'shopease',
    featured: false,
    title: 'ShopEase',
    completion: 'December 2025',
    category: 'Mini Project – E-Commerce Web Application',
    description:
      'A responsive e-commerce web application where users can browse products, view product details, manage their shopping cart, and proceed to a frontend checkout demonstration.',
    features: [
      'Product browsing with categories',
      'Product details with images and pricing',
      'Add to Cart, Remove, and Update Quantity',
      'Frontend checkout demonstration',
      'Search and filtering',
      'Responsive layout',
      'Reusable React components',
      'React Router navigation',
    ],
    techStack: [
      'React',
      'Vite',
      'React Router DOM',
      'CSS / Tailwind CSS',
      'JSON data',
      'React Icons',
    ],
    githubUrl: 'https://github.com/Nipun-2005/ECOMM',
    githubLabel: 'View Repository',
  },
];

export const CONTACT_LINKS = {
  linkedin: 'https://www.linkedin.com/in/nipun-malik-39a095340/',
  github: 'https://github.com/Nipun-2005',
  email: 'maliknipun2807@gmail.com',
};
