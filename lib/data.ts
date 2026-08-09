
// ─────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH — Anmol Agarwal Portfolio Data
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Anmol Agarwal',
  initials: 'AA',
  location: 'Ghaziabad, Uttar Pradesh, India',
  phone: '+91 79064 02920',
  email: 'anmolagrval9917@gmail.com',

  linkedin: 'https://www.linkedin.com/in/anmol-agarwal-556105298/',
  github: 'https://github.com/Anmolagarwal16',

  roles: [
    'Data Analyst',
    'Data Scientist',
    'ML Enthusiast',
    'Software Engineer',
  ],

  title: 'Data Science Graduate & Data Analyst',

  tagline:
    'I turn messy, real-world data into dashboards, models, and decisions — with Python, SQL and Power BI as my instruments of choice.',

  summary:
    'Detail-oriented and metrics-driven Data Science graduate (83.3% B.Tech) with solid foundations in statistical data analysis, machine learning algorithms, and interactive business intelligence dashboarding. Proven ability to clean, validate, and extract actionable insights from complex datasets. Adept at building robust predictive models using Python and developing enterprise-ready visual analytics in Power BI to drive data-informed workflows.',

  resumeFile: '/Anmol_Agarwal_Resume.pdf',
  avatar: '/profile.jpg',
};

export const stats = [
  { label: 'Projects Shipped', value: 4, suffix: '' },
  { label: 'Certifications', value: 12, suffix: '' },
  { label: 'Core Technologies', value: 13, suffix: '+' },
  { label: 'Academic Score', value: 83.3, suffix: '%' },
];

export type SkillCategory = {
  id: string;
  label: string;
  query: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    query: 'languages I think in',
    skills: ['Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    id: 'analytics',
    label: 'Data Analytics',
    query: 'turning raw rows into answers',
    skills: [
      'Data Analysis',
      'Data Cleaning',
      'Data Validation',
      'Data Visualization',
      'Basic Statistics',
      'Reporting',
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    query: 'where the data lives',
    skills: ['MySQL'],
  },
  {
    id: 'ml',
    label: 'Machine Learning / AI',
    query: 'models that learn from data',
    skills: ['Scikit-Learn', 'Pandas', 'NumPy'],
  },
  {
    id: 'web',
    label: 'Web Development',
    query: 'shipping it to a browser',
    skills: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'tools',
    label: 'Tools',
    query: 'the daily workbench',
    skills: ['Microsoft Excel', 'Power BI (Advanced DAX)'],
  },
];

export type Experience = {
  company: string;
  role: string;
  duration: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    company: 'Softpro India',
    role: 'Data Analyst Intern',
    duration: 'July 2025 – August 2025',
    points: [
      'Managed structured data validation, debugging routines, and testing operations for corporate database subsets.',
      'Synthesized operational datasets to contribute to automated weekly reporting workflows, minimizing entry errors with sharp attention to detail.',
      'Collaborated with cross-functional development teams in agile environments to systematically troubleshoot data engineering pipelines.',
    ],
  },
];

export type EducationItem = {
  degree: string;
  institution: string;
  duration: string;
  score: string;
};

export const education: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech) — CSE, Data Science',
    institution:
      'Raj Kumar Goel Institute of Technology (RKGIT), Ghaziabad',
    duration: '2022 – 2026',
    score: '83.3%',
  },
  {
    degree: 'Class XII (Senior Secondary), CBSE',
    institution: 'CBSE Board',
    duration: '2022',
    score: '70.4%',
  },
  {
    degree: 'Class X (Secondary School Certificate), CBSE',
    institution: 'CBSE Board',
    duration: '2020',
    score: '76.8%',
  },
];

export type Project = {
  id: string;
  name: string;
  description: string;
  features: string[];
  tech: string[];
  github: string | null;
  demo: string | null;
};

export const projects: Project[] = [
  {
    id: 'personal-portfolio',
    name: 'Personal Portfolio Website',
    description:
      'A modern, responsive personal portfolio website showcasing my skills, experience, projects, education, certifications, and professional profile.',
    features: [
      'Built a responsive portfolio using Next.js, React, TypeScript, and Tailwind CSS',
      'Implemented interactive sections for skills, experience, projects, education, certifications, and contact',
      'Integrated Web3Forms to enable functional contact-form submissions',
      'Used AI-assisted development with Claude AI for code generation, debugging, and UI improvements',
      'Deployed the production website on Vercel with GitHub integration and automatic deployments',
    ],
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Web3Forms',
      'Vercel',
    ],
    github:
      'https://github.com/Anmolagarwal16/anmol-agarwal-portfolio',
    demo:
      'https://anmol-agarwal-portfolio-mu.vercel.app',
  },

  {
    id: 'plant-growth-powerbi',
    name: 'Predicting Plant Growth Using Power BI',
    description:
      'An interactive, multi-page Power BI dashboard that models environmental and plant-growth metrics for non-technical stakeholders.',
    features: [
      'Engineered a multi-page dashboard using custom DAX queries to model environmental and plant growth metrics',
      'Optimized raw data ingestion pipelines to improve visualization readability',
      'Made complex metrics accessible to non-technical stakeholders',
    ],
    tech: ['Power BI', 'DAX', 'Data Modeling'],
    github: '#',
    demo: null,
  },

  {
    id: 'heart-disease-prediction',
    name: 'Heart Disease Prediction Model Using Machine Learning',
    description:
      'A classification model that predicts heart disease risk factors from clinical medical data.',
    features: [
      'Formulated a robust classification model using Python and Scikit-Learn',
      'Executed end-to-end preprocessing: EDA, missing-attribute handling, and feature scaling',
      'Applied statistical validation protocols to evaluate accuracy and precision matrix parameters',
    ],
    tech: [
      'Python',
      'Scikit-Learn',
      'Pandas',
      'NumPy',
      'EDA',
    ],
    github: '#',
    demo: null,
  },

  {
    id: 'food-delivery-frontend',
    name: 'Food Delivery Web Application (Frontend)',
    description:
      'A fully responsive, intuitive web frontend with interactive consumer-facing features.',
    features: [
      'Architected a fully responsive and intuitive interface with interactive consumer features',
      'Implemented clean UI/UX using structured HTML, CSS, and JavaScript',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: '#',
    demo: null,
  },
];

export type Certification = {
  name: string;
  issuer: string;
  score?: string;
};

export const certifications: Certification[] = [
  {
    name: 'Data Structures and Algorithms Using Java',
    issuer: 'NPTEL',
  },
  {
    name: 'Programming in Java',
    issuer: 'NPTEL',
  },
  {
    name: 'Data Analytics with Python',
    issuer: 'NPTEL',
  },
  {
    name: 'Introduction to Internet of Things',
    issuer: 'NPTEL',
  },
  {
    name: 'Design and Analysis of Algorithms',
    issuer: 'NPTEL',
  },
  {
    name: 'Introduction to Machine Learning',
    issuer: 'NPTEL',
  },
  {
    name: 'Certificate of Appreciation – CoderClash',
    issuer: 'CoderClash',
  },
  {
    name: 'Contribution to DataQuest for the Past 3 Years',
    issuer: 'DataQuest',
  },
  {
    name: 'Certificate of Achievement – 3rd Position in Tech Trivia',
    issuer: 'Tech Trivia',
  },
  {
    name: 'Experiential Learning: Data Visualization',
    issuer: 'FutureSkills Prime',
    score: '89.50%',
  },
  {
    name: 'Data Engineering & Visualization Track',
    issuer: 'HCLTech',
  },
  {
    name: 'Generative AI Foundation Certificate',
    issuer: 'upGrad in collaboration with Microsoft',
  },
];

export type Service = {
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    title: 'Data Analysis',
    description:
      'Cleaning, validating, and exploring datasets to surface the signal — the same rigor applied during a corporate data-analyst internship.',
  },
  {
    title: 'Dashboard Development',
    description:
      'Multi-page Power BI dashboards with custom DAX measures, built for readability by non-technical stakeholders.',
  },
  {
    title: 'Python & ML Development',
    description:
      'End-to-end model pipelines with Pandas, NumPy, and Scikit-Learn — from EDA and feature scaling to validation.',
  },
  {
    title: 'Web Development',
    description:
      'Responsive, accessible front-end interfaces built with HTML5, CSS3, and JavaScript.',
  },
];

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];
