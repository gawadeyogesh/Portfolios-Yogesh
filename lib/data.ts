/**
 * All portfolio content lives here. Every section component (home preview and
 * full page) reads from this file, so editing a fact once updates it everywhere.
 */

export const tagline =
  'Building Intelligent Systems with Computer Vision, Machine Learning & Full Stack Engineering'

export const intro = [
  'I’m an **AI/ML & R&D professional** working at **Ajinkya Chemtech Private Limited**, where I build AI/ML solutions, backend APIs and intelligent automation for enterprise clients.',
  'Before that I was a **Backend Developer at Ramscript**, where I built the production backend for **Equifiz**, a live stock & fund research platform. I also built the frontend of **Valayantra**, an engineering solutions company, where I now lead the project as **Project Lead & Mentor**. I’m a **published Indian Utility Patent** author and an **NPTEL Java Gold Medalist (Top 2%)**.',
]

export const stats = [
  { value: '9.13', label: 'CGPA', caption: 'B.Tech Computer Science & Engineering' },
  { value: 'Top 2%', label: 'NPTEL Java Gold Medal', caption: 'Out of 16,000+ participants' },
  { value: '1', label: 'Published Patent', caption: 'Indian Utility Patent · Road Sign AI' },
  { value: '2', label: 'Live Production Websites', caption: 'Equifiz backend · Valayantra frontend' },
  { value: '6', label: 'Certifications & Awards', caption: 'IIT Madras, Oracle, NPTEL & more' },
  { value: '7', label: 'Projects Built', caption: 'FinTech, EdTech, AI/ML & automation' },
]

export const about = {
  subtitle: 'AI/ML engineer, researcher, and problem solver',
  paragraphs: [
    'I’m an **AI/ML & R&D Professional** with expertise in Software and Full Stack Development, currently working as **Technical Support Executive & AI/ML Engineer at Ajinkya Chemtech Private Limited**, delivering innovative technology solutions.',
    'My core competencies span **Computer Vision, Machine Learning, and Patent & Technology Innovation**. I design and implement intelligent AI/ML systems using deep learning frameworks, develop full-stack applications with Next.js, and use Java, Python and SQL for scalable backend solutions.',
    'As a **published patent author** (Indian Utility Patent — Application No. 202621072786) and **NPTEL Java Gold Medalist** (Top 2%), I combine academic excellence with practical innovation to solve real-world problems.',
  ],
  highlights: [
    'AI/ML & Computer Vision Model Development',
    'Patent & Technology Innovation',
    'Full Stack Development (Java · Python · SQL · Next.js)',
    'Production FinTech Backend Systems',
  ],
}

export type Education = {
  school: string
  short: string
  degree: string
  period: string
  location: string
  tags: string[]
  details: string[]
}

export const education: Education[] = [
  {
    school: 'Tatyasaheb Kore Institute of Engineering and Technology',
    short: 'TK',
    degree: 'B.Tech in Computer Science & Engineering',
    period: '2022 – 2026',
    location: 'Warananagar, Maharashtra',
    tags: ['CGPA 9.13', 'Academic Rank Holder', 'Best Outgoing Student'],
    details: [
      'Led the final-year project team for a Road Sign Recognition System using CNN and RL-GAN',
      'Published Indian Utility Patent (Application No. 202621072786)',
      'NPTEL Java Gold Medalist — Top 2% of 16,000+ participants',
      'Completed NPTEL — Introduction to Machine Learning (IIT Madras)',
    ],
  },
]

export type Experience = {
  company: string
  short: string
  role: string
  period: string
  location: string
  bullets: string[]
  links?: { label: string; href: string }[]
}

export const experience: Experience[] = [
  {
    company: 'Ajinkya Chemtech Private Limited',
    short: 'AC',
    role: 'Technical Support Executive & AI/ML Engineer',
    period: 'Present',
    location: 'India',
    bullets: [
      'Developing **AI/ML solutions** and intelligent automation systems for enterprise clients',
      'Creating **backend APIs and microservices** using Python, Java and Node.js',
      'Designing **cloud-based architectures** on AWS, Azure and Google Cloud',
      'Implementing cybersecurity frameworks and network security protocols',
    ],
  },
  {
    company: 'Ramscript Private Limited',
    short: 'RS',
    role: 'Backend Developer',
    period: 'Jan 2026 – Jul 2026',
    location: 'India',
    bullets: [
      'Built the full production backend for **Equifiz** (equifiz.com), a live stock, fund & IPO research platform for Indian investors',
      'Built **REST APIs and automation workflows** with Node.js, Next.js, Prisma ORM, PostgreSQL and MongoDB',
      'Developed FinTech modules: **portfolio, holdings, trades, alerts and market analysis**',
      'Implemented **real-time updates** using RabbitMQ, Redis, WebSocket and Docker',
      'Also built a Telegram bot and OCR automation; integrated **Clerk auth** for secure user data',
    ],
  },
  {
    company: 'IIT Ropar, Punjab',
    short: 'IIT',
    role: 'Application Developer Intern',
    period: 'Nov 2025 – Jan 2026',
    location: 'Punjab, India',
    bullets: [
      'Selected for the internship on the strength of the **NPTEL Java Gold Medal (Top 2%)**',
      'Worked on **live projects** at IIT Ropar’s Vicharanashala lab',
      'Contributed to **AjraSakha**, an AI agricultural advisory platform (sakha.vicharanashala.ai): an expert question–answer review workflow backed by **RAG and MCP servers** for crop practices, market prices and FAQs',
      'Contributed to **ViBe**, an online learning platform with continuous assessment, AI-generated quizzes and smart proctoring',
      'Stack: **TypeScript, React 19, TanStack Router & Query, Node.js, Express, MongoDB, Firebase**, and Python with **LlamaIndex and FastMCP**',
    ],
    links: [
      { label: 'AjraSakha repo', href: 'https://github.com/gawadeyogesh/ajrasakha_IIT_Project' },
      { label: 'ViBe repo', href: 'https://github.com/gawadeyogesh/vibe_IIT_Project' },
      { label: 'AjraSakha live', href: 'https://sakha.vicharanashala.ai' },
    ],
  },
]

export type Project = {
  slug: string
  title: string
  description: string
  tech: string[]
  badges: string[]
  link?: string
  /** Flagship projects get a full-width card with extra detail. */
  featured?: {
    tagline: string
    role: string
    /** 'live' shows a green Live pill; 'code' marks a project whose link is its source repo. */
    status?: 'live' | 'code'
    linkLabel?: string
    contributions: string[]
    modulesTitle?: string
    modules: { name: string; detail: string }[]
    /** Shown only on the full projects page. */
    challenges?: { challenge: string; solution: string }[]
  }
}

export const projects: Project[] = [
  {
    slug: 'equifiz',
    title: 'Equifiz — Stock, Fund & IPO Research Platform',
    description:
      'A live research and analytics platform for Indian investors: screen NSE & BSE stocks, compare mutual funds and ETFs, track portfolios and ask Fiz AI about any listed company. I built its production backend end to end.',
    tech: ['Node.js', 'Next.js', 'Prisma', 'PostgreSQL', 'MongoDB', 'RabbitMQ', 'Redis', 'WebSocket', 'Docker', 'Clerk Auth'],
    badges: ['Live in Production', 'Full Backend Ownership', 'NSE & BSE Coverage'],
    link: 'https://equifiz.com',
    featured: {
      tagline: 'Invest Simpler, Trade Smarter — market intelligence for every Indian investor',
      role: 'Backend Developer · Ramscript Private Limited',
      contributions: [
        'Designed and built the **production backend and REST APIs** behind the platform using Node.js, Next.js and Prisma ORM',
        'Modelled market, company, fund and user data across **PostgreSQL and MongoDB**',
        'Built **portfolio, holdings, trades, watchlist and price-alert** services with P&L, XIRR and CAGR calculations',
        'Implemented live updates and background jobs with **RabbitMQ, Redis and WebSocket**, containerised with **Docker**',
        'Integrated **Clerk authentication** so each user’s financial data stays private and secure',
      ],
      modulesTitle: 'Platform modules powered by the backend',
      modules: [
        { name: 'Stock Screener', detail: 'Filter NSE/BSE stocks by market cap, ROE, P/E, D/E, dividend yield & sector; save custom screens' },
        { name: 'Fiz AI', detail: 'AI answers about any listed company, with charts and cited sources' },
        { name: 'Portfolio Monitoring', detail: 'Holdings, unrealised P&L, XIRR, CAGR and sector split' },
        { name: 'Watchlist & Alerts', detail: 'Price alerts that notify users when a stock hits a target' },
        { name: 'Company Pages', detail: 'Price, valuation ratios, financials, shareholding, peers and news' },
        { name: 'Fiz Quest', detail: 'Virtual trading with ₹10L virtual cash, lobbies and one-on-one duels' },
        { name: 'Mutual Funds & ETFs', detail: 'NAV, returns, risk ratios, holdings and side-by-side comparison' },
        { name: 'IPOs, Indices & Bonds', detail: 'Upcoming IPOs, index constituents and bonds by yield & rating' },
        { name: 'Valuation Models', detail: 'DCF, reverse DCF, dividend discount and Graham models' },
        { name: 'Sector & Correlation', detail: 'Sector performance and how stocks, sectors and indices move together' },
        { name: 'Fiz Swipe', detail: 'Swipe through company decks into watchlist or research queues' },
        { name: 'News & Super Investors', detail: 'Market news, results, announcements and top investors’ holdings' },
      ],
    },
  },
  {
    slug: 'valayantra',
    title: 'Valayantra — Engineering Solutions Platform',
    description:
      'Website and web platform for Valayantra, a technology company delivering IoT, AI/ML, robotics and software solutions, internships and engineering projects for students and businesses. I built the frontend and now lead the project as Project Lead & Mentor.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'Responsive UI', 'Auth / Login', 'Admin Panel'],
    badges: ['Live in Production', 'Frontend Developer', 'Project Lead & Mentor'],
    link: 'https://www.valayantra.com',
    featured: {
      tagline: 'Innovating Engineering Solutions for the Future — IoT · AI/ML · Robotics',
      role: 'Frontend Developer → Project Lead & Mentor (ongoing)',
      contributions: [
        'Built the **complete frontend** of valayantra.com with **React, Vite and Tailwind CSS**, fully responsive across devices',
        'Developed the **services, projects showcase, internship and project application** flows',
        'Implemented the **device store, user login and admin** sections of the platform',
        'Now **leading the project and mentoring the team**, guiding its continued development and new features',
      ],
      modules: [
        { name: 'Services Hub', detail: 'Internship programs, product engineering, company products and device sales' },
        { name: 'Internship Programs', detail: 'Industry training in C, C++, Python, Java, AI and ML with online applications' },
        { name: 'Projects & Solutions', detail: 'Student and business project requests from concept to working device' },
        { name: 'Buy the Device', detail: 'Store for electronics components, sensors and microcontrollers' },
        { name: 'Our Work Showcase', detail: 'IoT, robotics and automation projects with status, category and details' },
        { name: 'Login & Admin', detail: 'User accounts plus an admin area for managing the platform' },
      ],
    },
  },
  {
    slug: 'nodues-portal',
    title: 'NoDues Portal — Digital No-Dues Clearance System',
    description:
      'A full-stack MERN app that digitises college no-dues clearance. Students track every department’s status in real time and download a QR-verifiable certificate; departments approve or reject their own sections; admins manage thousands of students with bulk CSV import, analytics and a full audit trail.',
    tech: ['React 19', 'Vite', 'Tailwind CSS', 'Node.js 22', 'Express 5', 'MongoDB', 'Mongoose', 'Zod', 'JWT', 'PDFKit', 'Docker', 'GitHub Actions'],
    badges: ['Full-Stack MERN', '32 Automated Tests', 'CI/CD + Docker', 'PWA'],
    link: 'https://github.com/gawadeyogesh/nodues-portal',
    featured: {
      tagline: 'Replaces paper no-dues forms with online department approvals and QR-verifiable PDF certificates',
      role: 'Full-Stack Developer · Design, build, testing & deployment',
      status: 'code',
      linkLabel: 'View code on GitHub',
      contributions: [
        'Designed and built the **full-stack application**: database models, REST API and React frontend',
        'Rebuilt an early prototype into a **production-ready system**: moved from Create React App to **Vite** and redesigned auth around **secure cookie sessions**',
        'Designed the **department-wise approval workflow** and **role-based access control**',
        'Built **PDF certificate generation with QR-code verification** and a public /verify page',
        'Hardened security: **httpOnly JWT cookies, CSRF guard, rate limiting, account lockout, OTP password reset**, Zod validation and NoSQL-injection protection',
        'Wrote **32 automated tests** and set up **Docker, GitHub Actions CI** and deployment on Render, Vercel and MongoDB Atlas',
      ],
      modulesTitle: 'Key features',
      modules: [
        { name: 'Student Dashboard', detail: 'Live progress ring, status per department with remarks, MahaDBT ID entry' },
        { name: 'Department Approvals', detail: 'Role-based access — each admin approves or rejects only their own sections' },
        { name: 'QR-Verifiable Certificates', detail: 'PDF No Dues certificate with unique ID and a public /verify page' },
        { name: 'Analytics Dashboard', detail: 'Clearance rate and pending items by section and by department' },
        { name: 'Bulk CSV Import & Export', detail: 'Student and fee import with secure temp passwords; formula-injection-safe export' },
        { name: 'Search & Pagination', detail: 'Server-side search, filters and pagination over indexed MongoDB queries' },
        { name: 'Audit Log', detail: 'Every approval, rejection and manual override recorded' },
        { name: 'Secure Auth', detail: 'Email OTP password reset and forced password change at first login' },
        { name: 'Installable PWA', detail: 'Responsive, installable on phones and light on mobile data' },
      ],
      challenges: [
        { challenge: 'Secrets and student data had been committed to the original repo', solution: 'Moved to environment-based config with startup validation and republished to a fresh, clean repository' },
        { challenge: 'Login tokens in localStorage could be stolen by injected scripts', solution: 'Switched to httpOnly cookies with a CSRF header check and a strict CORS allow-list' },
        { challenge: 'Frontend (Vercel) and API (Render) on different domains broke cookies in some browsers', solution: 'Proxied /api through Vercel so the session cookie stays first-party' },
        { challenge: 'Filtering thousands of students in memory was slow', solution: 'Stored computed status on each student and used indexed MongoDB queries with pagination' },
        { challenge: 'Paper certificates can be forged', solution: 'Unique certificate IDs with QR codes linking to a public verification page' },
      ],
    },
  },
  {
    slug: 'road-sign-recognition',
    title: 'Road Sign Recognition System',
    description:
      'CNN-based traffic sign recognition with an RL-guided GAN that reconstructs damaged or partially visible signs.',
    tech: ['Python', 'TensorFlow', 'Keras', 'CNN', 'GAN', 'OpenCV'],
    badges: ['Patent Published', 'Team Lead'],
    link: '/patents',
  },
  {
    slug: 'fintech-modules',
    title: 'FinTech Microservices',
    description:
      'Portfolio management, holdings tracking, trade execution, alerts and market analysis services in production.',
    tech: ['REST APIs', 'Prisma', 'PostgreSQL', 'Microservices'],
    badges: ['Production Code'],
  },
  {
    slug: 'automation-systems',
    title: 'Automation Systems',
    description:
      'Telegram bots, OCR automation workflows and news automation for real-time data processing and notifications.',
    tech: ['Node.js', 'Telegram API', 'OCR', 'RabbitMQ'],
    badges: ['Production'],
  },
  {
    slug: 'dsa',
    title: 'Data Structures & Algorithms',
    description:
      'Regular problem-solving on LeetCode and GeeksforGeeks with a focus on complexity analysis and optimisation.',
    tech: ['Java', 'Python', 'C++', 'Algorithms'],
    badges: ['Practice'],
    link: 'https://leetcode.com/u/yogeshgawade798/',
  },
]

export const patent = {
  title:
    'Road Sign Recognition System Using CNN and Reinforcement Learning Guided GAN-Based Reconstruction for Damaged Road Signs',
  venue: 'Indian Utility Patent · Application No. 202621072786',
  date: 'Published 26 June 2026',
  status: 'Published',
  role: 'Team Leader',
  summary:
    'An AI framework that uses a CNN for traffic sign classification and a Reinforcement Learning Guided GAN (RL-GAN) to reconstruct damaged or partially visible road signs, giving robust recognition under challenging real-world conditions.',
  tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'CNN', 'GAN', 'Reinforcement Learning', 'NumPy', 'Pandas'],
  responsibilities: [
    'Project coordination and team leadership',
    'Technical documentation and research paper preparation',
    'Patent drafting and filing',
    'Deep learning model development and optimisation',
  ],
}

export const researchInterests = [
  { title: 'Computer Vision', items: ['Image Classification', 'Object Recognition', 'Image Reconstruction'] },
  { title: 'Machine Learning & AI', items: ['Deep Learning', 'GANs', 'Reinforcement Learning'] },
  { title: 'Backend Systems', items: ['Microservices', 'Real-time Pipelines', 'Message Queues'] },
  { title: 'Innovation', items: ['Patent Drafting', 'R&D', 'Technical Writing'] },
]

export const skillGroups = [
  {
    title: 'Programming Languages',
    skills: ['🐍 Python', '☕ Java', '🟨 JavaScript', '🔷 TypeScript', '🗄️ SQL', '⚙️ C++', 'C', 'HTML/CSS'],
  },
  {
    title: 'AI/ML & Computer Vision',
    skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Keras', 'OpenCV', 'CNN', 'GAN', 'NLP', 'Deep Learning'],
  },
  {
    title: 'Full Stack Development',
    skills: ['Next.js', 'React.js', 'Node.js', 'Express.js', 'Spring Boot', 'Prisma', 'REST APIs', 'Microservices'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Elasticsearch', 'Database Design'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'RabbitMQ', 'Jenkins', 'Linux', 'Git/GitHub', 'Postman'],
  },
  {
    title: 'R&D & Professional',
    skills: ['Patent Drafting', 'Technical Documentation', 'System Design', 'Problem Solving', 'Team Leadership'],
  },
]

export const certifications = [
  { title: 'NPTEL Java Gold Medalist', issuer: 'NPTEL', year: '2025', note: 'Top 2% of 16,000+ participants' },
  { title: 'Introduction to Machine Learning', issuer: 'IIT Madras · NPTEL', year: '2025', note: 'ML fundamentals and algorithms' },
  { title: 'Oracle Cloud Infrastructure — AI Foundations Associate', issuer: 'Oracle', year: '2025', note: 'Cloud infrastructure & AI foundations' },
  { title: 'Oracle Cloud Generative AI Professional', issuer: 'Oracle', year: '2025', note: 'Generative AI on OCI' },
  { title: 'Smart India Hackathon', issuer: 'Government of India', year: '2024', note: 'National-level hackathon participant' },
  { title: 'Academic Rank Holder', issuer: 'TKIET', year: '2026', note: 'Best Outgoing Student — CSE' },
]
