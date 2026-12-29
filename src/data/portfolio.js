/**
 * Single source of truth for all portfolio content.
 * Grounded in Pawan Paliwal's resume and explicitly provided project details.
 * Note: Go is intentionally listed ONLY under the CloudDeck project card.
 */

export const site = {
  monogram: 'PP',
  name: 'Pawan Paliwal',
  role: 'Software Engineer',
  drawingCode: 'FOLIO PP-001',
  edition: '2026 Edition',
  tagline: 'Software systems engineered with quiet precision.',
  summary:
    'Full Stack Developer with 2+ years of experience building robust, scalable web applications using React.js, Next.js, Node.js, Express.js, TypeScript, and MongoDB. Skilled in end-to-end development, microservices, secure REST APIs, JWT authentication, system design, CI/CD, and cloud deployments on AWS, Vercel, and Render.',
  summaryDetails:
    'Experienced in database optimization, performance enhancement, and developing maintainable solutions that deliver reliable, high-quality user experiences.',
  resumeUrl: '/pawan-paliwal-resume.pdf',
  resumeFileName: 'Pawan-Paliwal-Resume.pdf',
  contact: {
    email: 'paliwalpawan505@gmail.com',
    phone: '+91-9536395494',
    phoneHref: 'tel:+919536395494',
    github: 'https://github.com/Pawan-Paliwal',
    githubUsername: 'Pawan-Paliwal',
    githubLabel: 'github.com/Pawan-Paliwal',
  },
};

export const bootSequence = {
  title: 'Pawan Paliwal — Software Engineer',
  steps: [
    'Preparing folio grid',
    'Connecting API topology',
    'Indexing production plates',
    'Ready',
  ],
  rows: [
    { label: 'Role', value: 'Software Engineer' },
    { label: 'Experience', value: '2+ years' },
    { label: 'Core Stack', value: 'Node.js · Next.js · Express.js · TypeScript · React.js' },
    { label: 'Cloud', value: 'AWS · Docker · GitHub Actions · Vercel · Render' },
  ],
};

export const navLinks = [
  { index: '01', label: 'About', href: '#about' },
  { index: '02', label: 'Services', href: '#services' },
  { index: '03', label: 'Projects', href: '#projects' },
  { index: '04', label: 'Experience', href: '#experience' },
  { index: '05', label: 'Education', href: '#education' },
  { index: '06', label: 'Contact', href: '#contact' },
];

/**
 * Verified official SVG logos (Devicon CDN + Simple Icons).
 */
export const techLogos = {
  'JavaScript (ES6+)':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  JavaScript:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  TypeScript:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
  Go: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg',
  'Node.js':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
  'Express.js':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
  MySQL:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
  'MongoDB (Mongoose)':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
  MongoDB:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
  'Microsoft SQL Server':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg',
  'Apache Kafka':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg',
  'Redis Pub/Sub':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg',
  Redis:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg',
  AWS: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg',
  Docker:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
  Linux:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg',
  'GitHub Actions (CI/CD)':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg',
  'React.js':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  'Next.js':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg',
  HTML5:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  CSS3:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  'Tailwind CSS':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
  Git: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
  GitHub:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
  Postman:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg',
  'VS Code':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
  'Three.js':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg',
  'Anthropic Claude models':
    'https://cdn.simpleicons.org/anthropic/161614',
  Laravel:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg',
  '.NET':
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg',
  Firebase:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg',
};

export const marqueeRowOne = [
  { name: 'Node.js', logoKey: 'Node.js' },
  { name: 'Next.js', logoKey: 'Next.js' },
  { name: 'Express.js', logoKey: 'Express.js' },
  { name: 'TypeScript', logoKey: 'TypeScript' },
  { name: 'JavaScript (ES6+)', logoKey: 'JavaScript (ES6+)' },
  { name: 'React.js', logoKey: 'React.js' },
  { name: 'Three.js', logoKey: 'Three.js' },
  { name: 'Tailwind CSS', logoKey: 'Tailwind CSS' },
];

export const marqueeRowTwo = [
  { name: 'MySQL', logoKey: 'MySQL' },
  { name: 'MongoDB', logoKey: 'MongoDB' },
  { name: 'MS SQL Server', logoKey: 'Microsoft SQL Server' },
  { name: 'Apache Kafka', logoKey: 'Apache Kafka' },
  { name: 'Redis Pub/Sub', logoKey: 'Redis Pub/Sub' },
  { name: 'AWS', logoKey: 'AWS' },
  { name: 'Docker', logoKey: 'Docker' },
  { name: 'Linux', logoKey: 'Linux' },
  { name: 'GitHub Actions', logoKey: 'GitHub Actions (CI/CD)' },
  { name: 'Git', logoKey: 'Git' },
  { name: 'Postman', logoKey: 'Postman' },
];

/**
 * By the numbers metrics (tailored to backend engineering).
 */
export const metrics = [
  {
    numeric: 2,
    prefix: '',
    suffix: '+',
    value: '2+',
    label: 'Years of Experience',
    source: 'Backend & software engineering',
  },
  {
    numeric: 50,
    prefix: '',
    suffix: '+',
    value: '50+',
    label: 'Projects Completed',
    source: 'Production builds & REST APIs',
  },
  {
    numeric: 20,
    prefix: '',
    suffix: '+',
    value: '20+',
    label: 'Freelance Clients',
    source: 'Clients served end to end',
  },
  {
    numeric: 100,
    prefix: '',
    suffix: '+',
    value: '100+',
    label: 'Database Relations',
    source: 'Complex schema architecture',
  },
  {
    numeric: 40,
    prefix: '',
    suffix: '+',
    value: '40+',
    label: 'Bugs Resolved',
    source: 'Query tuning & stability',
  },
  {
    numeric: 25,
    prefix: '',
    suffix: '%',
    value: '25%',
    label: 'Faster API Response',
    source: 'Via MySQL query optimization',
  },
];

export const about = {
  eyebrow: 'Executive Summary',
  headline: 'Engineering dependable APIs and refined web platforms end to end.',
  paragraphs: [
    'Software Engineer with 2+ years of experience building robust, scalable web applications using Node.js, Next.js, Express.js, React.js, TypeScript, and MongoDB.',
    'Focused on backend architecture, LMS & business platforms, microservices, secure REST APIs, JWT authentication, CI/CD pipelines, and cloud deployments across AWS, Vercel, and Render.',
  ],
  highlights: [
    { label: 'Core Focus', value: 'Backend Architecture & Software Engineering' },
    { label: 'Primary Runtimes', value: 'Node.js · Next.js · Express.js · TypeScript' },
    { label: 'Databases', value: 'MySQL · MongoDB · MS SQL Server' },
    { label: 'Cloud & Delivery', value: 'AWS · Docker · GitHub Actions · Vercel · Render' },
  ],
  workflow: [
    { step: '01', name: 'Schema', detail: 'Relational & document data modeling' },
    { step: '02', name: 'API', detail: 'Secure RESTful & Node.js services' },
    { step: '03', name: 'Scale', detail: 'Redis Pub/Sub & Apache Kafka events' },
    { step: '04', name: 'Deploy', detail: 'AWS, Docker, Linux & CI/CD pipelines' },
  ],
};

/**
 * Specialist Services grid (Go excluded here — kept strictly inside CloudDeck plate).
 */
export const specialistServices = [
  {
    index: '01',
    id: 'backend',
    icon: 'server',
    title: 'Backend & API Engineering',
    description:
      'Production RESTful APIs, WebSockets, microservices, JWT authentication, and Role-Based Access Control (RBAC).',
    deliverable: '50+ APIs & backend services',
    items: [
      { label: 'Node.js', logoKey: 'Node.js' },
      { label: 'Express.js', logoKey: 'Express.js' },
      { label: 'REST APIs', icon: 'network' },
      { label: 'WebSockets', icon: 'radio' },
      { label: 'Microservices', icon: 'blocks' },
      { label: 'RBAC', icon: 'shield' },
    ],
  },
  {
    index: '02',
    id: 'languages',
    icon: 'code',
    title: 'Core Languages & Runtimes',
    description:
      'Clean, type-safe application logic and maintainable server-side code across modern JavaScript and TypeScript.',
    deliverable: 'Scalable full-stack foundations',
    items: [
      { label: 'JavaScript (ES6+)', logoKey: 'JavaScript (ES6+)' },
      { label: 'TypeScript', logoKey: 'TypeScript' },
    ],
  },
  {
    index: '03',
    id: 'databases',
    icon: 'database',
    title: 'Databases & Event Streaming',
    description:
      'Complex relational modeling, query optimization, real-time Redis Pub/Sub updates, and Apache Kafka event pipelines.',
    deliverable: '100+ DB relations · 25% faster APIs',
    items: [
      { label: 'MySQL', logoKey: 'MySQL' },
      { label: 'MongoDB (Mongoose)', logoKey: 'MongoDB (Mongoose)' },
      { label: 'Microsoft SQL Server', logoKey: 'Microsoft SQL Server' },
      { label: 'Apache Kafka', logoKey: 'Apache Kafka' },
      { label: 'Redis Pub/Sub', logoKey: 'Redis Pub/Sub' },
    ],
  },
  {
    index: '04',
    id: 'cloud',
    icon: 'cloud',
    title: 'Cloud, Linux & DevOps',
    description:
      'Automated CI/CD pipelines, containerized workloads, self-hosted Linux tooling, and AWS infrastructure deployments.',
    deliverable: 'AWS · Vercel · Render · Docker',
    items: [
      { label: 'AWS', logoKey: 'AWS' },
      { label: 'Docker', logoKey: 'Docker' },
      { label: 'Linux', logoKey: 'Linux' },
      { label: 'GitHub Actions (CI/CD)', logoKey: 'GitHub Actions (CI/CD)' },
    ],
    note: 'AWS: EC2, EBS, AMI, ELB & ASG, S3, RDS, DynamoDB, Lambda, CloudFormation (IaC), Route 53',
  },
  {
    index: '05',
    id: 'frontend',
    icon: 'layers',
    title: 'Web, LMS & Interactive UI',
    description:
      'Responsive Next.js and React.js web apps, custom Learning Management Systems, Tailwind styling, and Three.js visuals.',
    deliverable: 'Full web & LMS delivery',
    items: [
      { label: 'React.js', logoKey: 'React.js' },
      { label: 'Next.js', logoKey: 'Next.js' },
      { label: 'Three.js', logoKey: 'Three.js' },
      { label: 'HTML5', logoKey: 'HTML5' },
      { label: 'CSS3', logoKey: 'CSS3' },
      { label: 'Tailwind CSS', logoKey: 'Tailwind CSS' },
    ],
  },
  {
    index: '06',
    id: 'tools',
    icon: 'wrench',
    title: 'Developer Tooling & QA',
    description:
      'Structured version control, API verification workflows, debugging, and production issue resolution.',
    deliverable: '40+ bugs resolved',
    items: [
      { label: 'Git', logoKey: 'Git' },
      { label: 'GitHub', logoKey: 'GitHub' },
      { label: 'Postman', logoKey: 'Postman' },
      { label: 'VS Code', logoKey: 'VS Code' },
    ],
  },
];

/**
 * Featured project plates (01/05 – 05/05) with Barcode India placed FIRST before CloudDeck.
 */
export const featuredProjects = [
  {
    plate: '01/05',
    folio: 'FOLIO 01',
    title: 'Barcode India',
    url: 'https://www.barcodeindia.com/',
    displayUrl: 'barcodeindia.com',
    type: 'Enterprise Business Platform · Production Client',
    screenshot: '/projects/barcode-india.jpg',
    summary:
      'Enterprise web platform for Barcode India (BCI). Built REST APIs to store, process, and serve business data to the Next.js frontend, alongside CRUD and reporting modules for consistent client operations.',
    role: 'Software Engineer (Node.js, Next.js & MongoDB)',
    tech: ['Node.js', 'Next.js', 'MongoDB'],
    explanations: {
      simple:
        'Barcode India (BCI) needed a reliable business website where their team could manage operational data and pull clean reports without manual spreadsheets. I built the behind-the-scenes engine and connected it to the website so records stay accurate and easy to access.',
      technical:
        'Implemented Node.js REST API endpoints backed by MongoDB to ingest, validate, and serve enterprise business records to a Next.js frontend. Engineered modular CRUD workflows and reporting endpoints to guarantee consistent state across client data views.',
    },
  },
  {
    plate: '02/05',
    folio: 'FOLIO 02',
    title: 'CloudDeck',
    url: 'https://clouddeck.dakshraman.in/',
    displayUrl: 'clouddeck.dakshraman.in',
    type: 'Open-Source Hosting Panel · Self-Hosted',
    screenshot: '/projects/clouddeck.jpg',
    summary:
      'Free, open-source self-hosted Linux hosting panel built to publish websites, configure email, and manage databases directly on your own Linux server.',
    role: 'Software Engineer (Go Backend & Next.js Frontend)',
    tech: ['Go', 'Next.js', 'Linux'],
    explanations: {
      simple:
        'Instead of paying for expensive control panels or memorizing tricky server commands, CloudDeck gives website owners a clean dashboard to launch sites, set up email, and manage databases right on their own Linux server.',
      technical:
        'Built a lightweight Go backend service interacting with Linux server processes to automate site publishing, email setup, and database management, paired with a modern Next.js management console.',
    },
  },
  {
    plate: '03/05',
    folio: 'FOLIO 03',
    title: 'Uniform Bucket',
    url: 'https://www.uniformbucket.com/',
    displayUrl: 'uniformbucket.com',
    type: 'B2B Uniform Platform & LMS · End-to-End Build',
    screenshot: '/projects/uniform-bucket.jpg',
    summary:
      'Complete B2B uniform manufacturer and supplier web platform along with its custom LMS (Learning Management System), designed and engineered end-to-end by me.',
    role: 'Software Engineer (Website & Custom LMS)',
    tech: ['Node.js', 'Next.js'],
    explanations: {
      simple:
        'Uniform Bucket supplies custom uniforms to businesses across industries. I built both their public B2B website and their internal Learning Management System (LMS) from scratch so they could showcase products and train teams in one place.',
      technical:
        'Engineered end-to-end full-stack delivery covering both the B2B web platform and a custom LMS using Node.js APIs and a Next.js frontend — handling application architecture, backend workflows, and production rollout solo.',
    },
  },
  {
    plate: '04/05',
    folio: 'FOLIO 04',
    title: 'Indlay',
    url: 'https://www.indlay.com/',
    displayUrl: 'indlay.com',
    type: 'Industrial Real Estate Marketplace · 1000+ Parks',
    screenshot: '/projects/indlay.jpg',
    summary:
      'Global industrial expansion marketplace. Architected the backend with 100+ complex database relations for 1000+ industrial park listings using Redis Pub/Sub to push updates without slowing the API.',
    role: 'Backend Architecture & Full Stack Integration',
    tech: ['Node.js', 'Express.js', 'Next.js', 'MySQL', 'Redis Pub/Sub'],
    explanations: {
      simple:
        'Indlay helps manufacturers and businesses discover industrial parks and land across countries. Because it tracks over 1,000 detailed listings that change frequently, I built a fast system that keeps updates live without slowing down searches.',
      technical:
        'Architected a normalized MySQL relational schema spanning 100+ complex relations for 1,000+ industrial park listings. Built Node.js/Express.js APIs connected to Next.js and decoupled live listing update broadcasts using Redis Pub/Sub to prevent API latency spikes.',
    },
  },
  {
    plate: '05/05',
    folio: 'FOLIO 05',
    title: 'Legacy of Marwar',
    url: 'https://www.legacyofmarwar.com/about-us',
    displayUrl: 'legacyofmarwar.com',
    type: 'Heritage Jewellery Brand · Production Client',
    screenshot: '/projects/legacy-of-marwar.jpg',
    summary:
      'Handcrafted silver jewellery web experience showcasing Marwar heritage collections, editorial storytelling, and product discovery.',
    role: 'Software Engineer (Node.js & Next.js)',
    tech: ['Node.js', 'Next.js'],
    explanations: {
      simple:
        'Legacy of Marwar is a handcrafted silver jewellery brand rooted in heritage craftsmanship. I built the web experience so visitors can browse collections smoothly and explore the brand story.',
      technical:
        'Developed the production web platform using a Node.js backend serving structured collection data to a responsive Next.js frontend focused on fast rendering and clean editorial browsing.',
    },
  },
];

/**
 * Additional production projects listed on the resume.
 */
export const additionalProjects = [
  {
    folio: 'ARCHIVE 01',
    title: 'Infra Outsource',
    url: 'https://infraoutsource.com',
    displayUrl: 'infraoutsource.com',
    type: 'Corporate website · Production client',
    tech: ['Node.js', 'Next.js', 'MySQL', 'Three.js', 'Anthropic Claude models'],
    highlights: [
      'API Layer: Built REST APIs in Node.js and connected them to a Next.js frontend for dynamic content.',
      'AI-Assisted Design: Used Claude to speed up UI design and layout, then built the final pages in Next.js.',
    ],
  },
  {
    folio: 'ARCHIVE 02',
    title: 'Cubastion Consulting',
    url: 'https://cubastionconsulting.com',
    displayUrl: 'cubastionconsulting.com',
    type: 'Enterprise technology company · Live product',
    tech: ['Next.js', 'Node.js', 'MySQL', 'Apache Kafka'],
    highlights: [
      'Enterprise Backend: Contributed to scalable backend systems for digital transformation and data engineering.',
      'Event Streaming: Worked with Apache Kafka for event-driven messaging between backend services.',
    ],
  },
];

export const experience = [
  {
    index: '01',
    role: 'Backend Developer',
    company: 'Prettify Creative Pvt. Ltd.',
    location: 'Gurugram, Haryana',
    period: 'August 2025 – Current',
    status: 'Current',
    bullets: [
      'Built and maintained 50+ RESTful APIs with Node.js and Express.js for production enterprise applications.',
      'Optimized MySQL queries and resolved 40+ bugs, reducing API response time by 25% and improving system stability.',
      'Integrated third-party services and APIs, including payment gateways, email and SMS services, cloud storage, maps, and social authentication, to automate workflows and deliver an end-to-end user experience.',
      'Supported CI/CD and deployments on AWS, Render, and Vercel; contributed to Laravel and .NET backend projects.',
      'Designed clean API contracts, middleware, and validation layers to keep production releases dependable across teams.',
    ],
    tags: ['50+ APIs', '40+ bugs resolved', '25% faster response'],
  },
  {
    index: '02',
    role: 'Software Engineer',
    company: 'AK Software Solutions',
    location: null,
    period: 'July 2024 – August 2025',
    status: 'Completed',
    bullets: [
      'Developed scalable MERN Stack and Next.js applications, with a focus on backend efficiency and scalable architecture across multiple industries.',
      'Built robust REST APIs with secure JWT authentication and Firebase real-time notifications, ensuring data integrity and a smooth user experience.',
      'Collaborated with cross-functional teams to follow best practices, improve development workflows, and deliver high-quality solutions on time.',
      'Architected reusable backend modules and relational/document schemas across MySQL and MongoDB to support multi-client product releases.',
    ],
    tags: ['MERN Stack', 'Next.js', 'JWT', 'Firebase'],
  },
];

export const education = [
  {
    index: '01',
    institution: 'Himalayan Institute of Technology',
    degree: 'Bachelor of Science in Information Technology',
    location: 'Dehradun, India',
    period: 'July 2021 – June 2024',
  },
];
