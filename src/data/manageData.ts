// Centralized data management for portfolio
// Edit these values to update your portfolio information

import profileImage from '../rr.jpeg';

// Personal Information
export const personalInfo = {
  name: {
    first: 'Ruchi',
    last: 'Jaiswal',
    full: 'Ruchi Jaiswal',
  },
  title: 'Full Stack Developer',
  description: 'Full Stack Developer specializing in Angular, Node.js, and DevOps, building secure, scalable, and high-performance web applications.',
  profileImage: profileImage,
};

// Experience & Stats
export const stats = {
  experienceStartDate: '2026-01-01', // Format: YYYY-MM-DD
  dataProcessed: 2,
  etlWorkflows: 200,
};

// Contact Information
export const contactInfo = {
  email: 'jaiswalruchi254@gmail.com',
  phone: '+91-8318546208',
  linkedin: 'https://www.linkedin.com/in/ruchi-jwal01/',
  linkedinLabel: 'ruchi-jwal01',
  github: 'https://github.com/RJais0911/',
  githubLabel: 'RJais0911',
  location: 'India',
};

// Links
export const links = {
  cvLink: 'https://drive.google.com/file/d/1UcZVKs0kHjT8IB9PFUToUQbAdnKNrbaI/view?usp=sharing',
};

// Footer
export const footerData = {
  role: 'Full Stack Developer',
  tagline: 'Built with Passion & Precision',
};

// About Section
export const aboutData = {
  getDescription: (months: number) => [
    `I am a Full Stack Developer with ${months} months of hands-on experience in Angular, Node.js, and modern DevOps workflows, focused on building secure and scalable web applications.`,
    'I enjoy solving complex engineering problems with clean architecture, strong authentication systems, optimized state management, and reliable CI/CD deployment pipelines.'
  ],
  specialties: [
    {
      title: 'Frontend Architecture',
      description: 'Angular 18+, RxJS, ReactJS, performance-first UI',
    },
    {
      title: 'Backend & APIs',
      description: 'Node.js, Express.js, RESTful services',
    },
    {
      title: 'DevOps Delivery',
      description: 'Docker, CI/CD, GitHub Actions, AWS',
    },
  ],
  quote: 'Secure systems + scalable architecture + great UX = impactful products.',
};

// Skills Section
export const skillsData = [
  {
    category: 'Languages',
    technologies: [
      { name: 'C', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/18/C_Programming_Language.svg' },
      { name: 'C++', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/18/ISO_C%2B%2B_Logo.svg' },
      { name: 'TypeScript', logo: 'https://www.svgrepo.com/show/374146/typescript-official.svg' },
      { name: 'JavaScript', logo: 'https://www.svgrepo.com/show/353925/javascript.svg' },
    ]
  },
  {
    category: 'Frontend',
    technologies: [
      { name: 'Angular (v18+)', logo: 'https://www.svgrepo.com/show/353396/angular-icon.svg' },
      { name: 'React', logo: 'https://www.svgrepo.com/show/452092/react.svg' },
      { name: 'HTML', logo: 'https://www.svgrepo.com/show/373669/html.svg' },
      { name: 'CSS', logo: 'https://www.svgrepo.com/show/373535/css.svg' },
      { name: 'Bootstrap', logo: 'https://www.svgrepo.com/show/353498/bootstrap.svg' },
      { name: 'Tailwind CSS', logo: 'https://www.svgrepo.com/show/374118/tailwind.svg' },
    ]
  },
  {
    category: 'Backend',
    technologies: [
      { name: 'Node.js', logo: 'https://www.svgrepo.com/show/354119/nodejs-icon.svg' },
      { name: 'Express.js', logo: 'https://www.svgrepo.com/show/330398/express.svg' },
      { name: 'RESTful APIs', logo: 'https://img.icons8.com/fluency/96/api-settings.png' },
      { name: 'Microservices', logo: 'https://img.icons8.com/fluency/96/services.png' },
    ]
  },
  {
    category: 'Databases',
    technologies: [
      { name: 'MongoDB', logo: 'https://www.svgrepo.com/show/331488/mongodb.svg' },
      { name: 'MySQL', logo: 'https://www.svgrepo.com/show/303251/mysql-logo.svg' },
      { name: 'PostgreSQL', logo: 'https://www.svgrepo.com/show/354200/postgresql.svg' },
      { name: 'Oracle', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg' },
    ]
  },
  {
    category: 'DevOps & Cloud',
    technologies: [
      { name: 'Docker', logo: 'https://www.svgrepo.com/show/448221/docker.svg' },
      { name: 'Kubernetes', logo: 'https://www.svgrepo.com/show/448233/kubernetes.svg' },
      { name: 'Jenkins', logo: 'https://www.svgrepo.com/show/373699/jenkins.svg' },
      { name: 'CI/CD Pipelines', logo: 'data:image/png;base64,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' },
      { name: 'AWS', logo: 'https://www.svgrepo.com/show/448266/aws.svg' },
      { name: 'GitHub Actions', logo: 'https://www.svgrepo.com/show/306098/githubactions.svg' },
    ]
  },
  {
    category: 'Tools',
    technologies: [
      { name: 'Git', logo: 'https://www.svgrepo.com/show/452210/git.svg' },
      { name: 'GitHub', logo: 'https://www.svgrepo.com/show/475654/github-color.svg' },
      { name: 'Postman', logo: 'https://www.svgrepo.com/show/354202/postman-icon.svg' },
      { name: 'VS Code', logo: 'https://www.svgrepo.com/show/452129/vs-code.svg' },
      { name: 'Nagios', logo: 'https://img.icons8.com/fluency/96/monitor.png' },
    ]
  },
];

// Soft Skills
export const softSkillsData = {
  title: 'Soft Skills',
  description: 'Communication and collaboration strengths that support effective delivery across teams and projects.',
  skills: [
    {
      name: 'Communication',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80',
    },
    {
      name: 'Problem Solving',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    },
    {
      name: 'Teamwork',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    },
    {
      name: 'Leadership',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80',
    },
    {
      name: 'Time Management',
      image: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=900&q=80',
    },
  ],
};

// Work Experience
export const experienceData = [
  {
    title: 'Software Engineer Intern',
    company: 'Relinns Technologies',
    companyLogo: 'data:image/png;base64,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',
    period: 'Jan 2026 – Apr 2026 (3 months)',
    startDate: '2026-01',
    endDate: '2026-03',
    sector: '3-Month Internship',
    achievements: [
      'Developed a high-performance Angular SPA handling 1000+ user interactions per day using standalone architecture and lazy loading',
      'Built secure authentication and authorization using JWT + RBAC to prevent unauthorized route access',
      'Optimized reactive data handling with RxJS, reducing unnecessary API calls by 20-30% using switchMap and debounceTime',
    ],
  },
];

// Projects
export const projectData = [
  {
    title: 'ShopSphere - Multi Vendor Marketplace',
    period: 'Dec 2025 - Jan 2026',
    techStack: ['Angular 18', 'Standalone Components', 'RxJS', 'JWT', 'RBAC', 'Docker', 'CI/CD'],
    description: 'A scalable multi-vendor marketplace built with Angular 18, emphasizing performance, secure access, and modular UI architecture.',
    highlights: [
      'Reduced initial load time by around 30% using lazy loading and standalone components.',
      'Implemented protected routes with JWT, RBAC, route guards, and HTTP interceptors.',
      'Built cart, wishlist, and product flows with reactive state management and API-driven persistence.',
    ],
  },
  {
    title: 'SmartHire AI - Resume Analyzer',
    period: 'Sep 2025 - Nov 2025',
    techStack: ['Angular', 'Gemini API', 'RxJS', 'Angular Material', 'Tailwind CSS'],
    description: 'An AI-powered resume analysis platform that generates structured scoring, ATS insights, and skill-based recommendations.',
    highlights: [
      'Applied a prompt-engineered pipeline for structured scoring and ATS insights.',
      'Improved job matching with a weighted skill recommendation engine.',
      'Delivered a production-ready dashboard UI with skeleton loaders, toast notifications, and modular architecture.',
    ],
  },
];

// Impact Highlights
export const impactData = [
  {
    icon: 'zap',
    title: 'ShopSphere Marketplace',
    description: 'Architected a scalable Angular 18 multi-vendor SPA with standalone components and lazy loading, improving initial load time by ~30%.',
  },
  {
    icon: 'cloud',
    title: 'Secure Authentication Stack',
    description: 'Implemented JWT, RBAC, route guards, and HTTP interceptors for robust protected routing and secure session handling.',
  },
  {
    icon: 'shield',
    title: 'Reactive State Management',
    description: 'Integrated REST APIs with HttpClient + RxJS for scalable async flows across products, cart, and user modules.',
  },
  {
    icon: 'rocket',
    title: 'DevOps Deployment Pipeline',
    description: 'Containerized with Docker and automated CI/CD via GitHub Actions to Vercel, enabling ~80% faster deployments.',
  },
  {
    icon: 'database',
    title: 'SmartHire AI Analyzer',
    description: 'Built an AI-driven Angular platform with Gemini API, prompt-based scoring, ATS insights, and weighted skill recommendations.',
  },
];

// Education
export const educationData = [
  {
    year: 'Aug 2022 - 2026 (Expected)',
    institute: 'Lovely Professional University, Punjab, India',
    degree: 'B.Tech - Computer Science and Engineering | CGPA: 8.01',
  },
  {
    year: 'Apr 2021 - Mar 2022',
    institute: 'Kendriya Vidyalaya OEF Cantt Kanpur, Uttar Pradesh',
    degree: '12th with Science (Senior Secondary)',
  },
  {
    year: 'Apr 2019 - Mar 2020',
    institute: 'Kendriya Vidyalaya OEF Cantt Kanpur, Uttar Pradesh',
    degree: '10th with Science (Secondary Education) ',
  },
];

// Achievements
export const achievementsData = [
  {
    title: 'Cloud Computing - NPTEL (Nov 2024)',
  },
  {
    title: 'Complete Interview Preparation - GeeksforGeeks (Jul 2024)',
  },
  {
    title: 'ChatGPT Advanced Data Analysis - Coursera (Apr 2024)',
  },
  {
    title: 'Solved 120+ problems on LeetCode and 250+ on GeeksforGeeks',
  },
  {
    title: 'Participated in Smart India Hackathon, strengthening collaboration and rapid prototyping skills',
  },
];

// Helper function to calculate years of experience
export const calculateYearsOfExperience = (): number => {
  const startDate = new Date(stats.experienceStartDate);
  const currentDate = new Date();
  const years = (currentDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
  return parseFloat(years.toFixed(1));
};

// Helper function to calculate months of experience
export const calculateMonthsOfExperience = (): number => {
  const startDate = new Date(stats.experienceStartDate);
  const currentDate = new Date();
  const months = (currentDate.getFullYear() - startDate.getFullYear()) * 12 +
    (currentDate.getMonth() - startDate.getMonth());
  return Math.max(1, months);
};
