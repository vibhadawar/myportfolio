import type {
  AchievementItem,
  ExperienceItem,
  ProfileData,
  ProjectItem,
  SkillItem,
} from '../types/portfolio'


export const PROFILE: ProfileData = {
  name: 'Vibha Dawar',
  initials: 'VD',
  title: 'Software Developer | AI Enthusiast',
  degree: 'B.Tech in Information Technology',
  university: 'Indian Institute of Information Technology, Lucknow',
  cgpa: '7.93 / 10.0',
  graduationYear: 'Class of 2028',
  studyPeriod: 'Aug 2024 – Jun 2028',
  location: 'Lucknow, India',
  timezone: 'IST (UTC+5:30)',
  availability: 'Open to Software Engineering & AI Internships',
  email: 'vibhadawar06@gmail.com',
  phone: '+91-9630576694',

  heroHeadline: 'Passionate about building, learning, and solving problems.',

  heroSubheadline:
    'I am a B.Tech Information Technology student at IIIT Lucknow who enjoys building software, exploring AI, and turning ideas into practical applications.',

  aboutLead:
    'I enjoy combining problem-solving skills with technology to build useful and meaningful applications.',

  aboutBody:
  'My interests lies in Artificial Intelligence, Machine Learning, and Full-Stack Development. I like exploring new technologies, solving practical problems, and turning ideas into working applications. Apart from development, I actively participate in competitive programming on LeetCode, CodeChef, and Codeforces, with 1,500+ problems solved.',
  coursework: [
    'Data Structures & Algorithms',
    'Design & Analysis of Algorithms',
    'DBMS',
    'OOPS',
    'Operating Systems',
    'Computer Networks',
    'Web Design',
  ],

  dsaStats: {
    totalSolved: 1500,
    leetcodeRating: 'Knight · 1,903',
    codechefRating: '3-Star · 1,608',
    codeforcesRank: 'Pupil · 1,343',
    platforms: [
      {
        name: 'LeetCode (Knight · 750+ Solved)',
        stat: '1,903 Max',
        detail: 'Global ranks 298, 1781, 2048 in Weekly Contests 515, 513, 512',
        fillPct: 92,
      },
      {
        name: 'CodeChef (3-Star)',
        stat: '1,608 Max',
        detail: 'Global ranks 180, 602, 784 in Starters 237, 230, 209',
        fillPct: 78,
      },
      {
        name: 'Codeforces (Pupil)',
        stat: '1,343 Max',
        detail: 'Global rank 2883 in Codeforces Round 31',
        fillPct: 68,
      },
      {
        name: 'Combined Algorithmic Volume',
        stat: '1,500+ Solved',
        detail: 'Across Codeforces, CodeChef, and LeetCode',
        fillPct: 96,
      },
    ],
  },
  currentlyExploring: [
    {
       topic: 'Artificial Intelligence & Machine Learning',
    detail: 'Exploring machine learning algorithms, deep learning, and building AI-powered applications.',
    },
    {
      topic: 'Data Structures & Algorithms',
    detail: 'Strengthening problem-solving skills, exploring algorithms, and participating in competitive programming contests.',
    },
    {
      topic: 'Full-Stack Development',
    detail: 'Building responsive web applications using React, Node.js, FastAPI, and modern backend technologies.',
    },
  ],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/vibhadawar',
      handle: 'github.com (update handle in portfolio.ts)',
      platform: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vibha-dawar-8a82b7325',
      handle: 'linkedin.com (update handle in portfolio.ts)',
      platform: 'linkedin',
    },
    {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/vibha_dwr/',
      handle: 'Knight · Max 1903 · 750+ solved',
      platform: 'leetcode',
    },
    {
      label: 'CodeChef',
      href: 'https://www.codechef.com/users/vibha_114',
      handle: '3-Star · Max 1608',
      platform: 'codechef',
    },
    {
      label: 'Codeforces',
      href: 'https://codeforces.com/profile/kirti456',
      handle: 'Pupil · Max 1343',
      platform: 'codeforces',
    },
  ],
}

export const SKILLS: SkillItem[] = [
  {
    name: 'C++',
    category: 'Languages',
    tier: 'Core',
    context: 'Competitive programming across 1,500+ DSA problems, STL optimization, and algorithms',
  },
  {
    name: 'Python',
    category: 'Languages',
    tier: 'Core',
    context: 'FastAPI microservices, Deep Learning pipelines, OpenCV vision, and SymPy compute',
  },
  {
    name: 'JavaScript',
    category: 'Languages',
    tier: 'Core',
    context: 'Interactive React UIs, Express APIs, Ethers.js Web3 clients, and async workflows',
  },
  {
    name: 'SQL (MySQL)',
    category: 'Languages',
    tier: 'Production',
    context: 'Relational schema design, joins, indexing, and DBMS query optimization',
  },
  {
    name: 'Deep Learning & Computer Vision',
    category: 'AI & ML',
    tier: 'AI / Systems',
    context: 'TensorFlow, Keras, OpenCV image segmentation, OCR extraction, and change analysis',
  },
  {
    name: 'LLMs, NLP & RL',
    category: 'AI & ML',
    tier: 'AI / Systems',
    context: 'Large Language Models, Natural Language Processing, and Reinforcement Learning workflows',
  },
  {
    name: 'Scikit-learn, NumPy, Pandas & Matplotlib',
    category: 'AI & ML',
    tier: 'Production',
    context: 'Feature engineering, matrix processing, exploratory analysis, and model evaluation',
  },
  {
    name: 'React.js, Vite & Tailwind CSS',
    category: 'Frameworks & Web',
    tier: 'Core',
    context: 'Responsive dashboards, Recharts analytics, Leaflet geospatial maps, and component UIs',
  },
  {
    name: 'FastAPI & Express.js',
    category: 'Frameworks & Web',
    tier: 'Production',
    context: 'High-throughput Python ML inference APIs and Node.js backend endpoints',
  },
  {
    name: 'Git, GitHub & Docker',
    category: 'Tools & CS Core',
    tier: 'Production',
    context: 'Containerized deployments, version control workflows, Linux, Vercel, and Firebase',
  },
  {
    name: 'CS Fundamentals',
    category: 'Tools & CS Core',
    tier: 'Core',
    context: 'Data Structures & Algorithms, OOP, DBMS, Operating Systems, and Computer Networks',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'geonova-earth-observation',
    title: 'GeoNova',
    tagline: 'AI-powered Earth observation platform for satellite segmentation & change analysis',
    category: 'AI & Vision',
    featured: true,
    timeline: 'Featured Project',
    role: 'AI & Full-Stack Developer',
    impactMetric: '~90% segmentation consistency',
    summary:
      'Built an AI-powered Earth observation platform using OpenCV for satellite image segmentation, vegetation detection, and environmental change analysis—paired with a FastAPI + React geospatial dashboard.',
    problem:
      'Monitoring deforestation, urban sprawl, and vegetation shifts across multi-date satellite imagery requires clean segmentation pipelines and an interactive visual explorer rather than static scripts.',
    solution:
      'Engineered OpenCV + NumPy image segmentation and temporal change-detection pipelines served via FastAPI, connected to a React + Leaflet + Recharts dashboard backed by Firebase.',
    highlights: [
      'Achieved ~90% land-cover segmentation consistency across benchmark Earth observation datasets.',
      'Built automated vegetation detection and multi-temporal environmental change comparison pipelines.',
      'Delivered interactive geospatial map overlays (Leaflet) and analytics charts (Recharts) with FastAPI + React.',
    ],
    architecture: [
      {
        layer: 'Vision Pipeline',
        component: 'OpenCV + NumPy Engine',
        detail: 'Performs land-cover segmentation, vegetation masking, and pixel-level delta detection.',
      },
      {
        layer: 'Inference API',
        component: 'FastAPI Service',
        detail: 'Processes satellite imagery uploads and returns structured masks and land-cover ratios.',
      },
      {
        layer: 'Geospatial UI',
        component: 'React.js + Vite + Leaflet',
        detail: 'Interactive map layers, before/after comparison views, and Recharts metrics.',
      },
      {
        layer: 'Persistence',
        component: 'Firebase + Tailwind CSS',
        detail: 'Stores analysis metadata and renders a responsive monitoring console.',
      },
    ],
    decisions: [
      {
        title: 'FastAPI + NumPy Vectorized Masking',
        rationale:
          'Separating Python vision compute into FastAPI kept heavy OpenCV matrix operations off the client while delivering fast JSON/mask responses to React.',
      },
      {
        title: 'Leaflet + Recharts Dual View',
        rationale:
          'Combining spatial map overlays with time-series Recharts allowed users to verify both where land cover changed and by what percentage.',
      },
    ],
    metrics: [
      { label: 'Segmentation Consistency', value: '~90%' },
      { label: 'Pipeline', value: 'OpenCV + NumPy' },
      { label: 'Backend API', value: 'FastAPI' },
      { label: 'Visualization', value: 'Leaflet + Recharts' },
    ],
    stack: [
      'React.js',
      'Vite',
      'FastAPI',
      'OpenCV',
      'NumPy',
      'Firebase',
      'Tailwind CSS',
      'Recharts',
      'Leaflet',
    ],
    githubUrl: 'https://github.com/vibhadawar/GeoNova',
    liveUrl: 'https://geo-sense-ai-5cvs-one.vercel.app/login',
    accent: 'violet',
    visualType: 'geonova',
  },
  {
    slug: 'intellisolve-ai-math-platform',
    title: 'IntelliSolve',
    tagline: 'AI-powered mathematical problem-solving platform with OCR & symbolic step-by-step solving',
    category: 'AI & Vision',
    featured: true,
    timeline: 'Featured Project',
    role: 'AI & Full-Stack Developer',
    impactMetric: '~90% OCR recognition accuracy',
    summary:
      'Built an AI mathematical problem-solving platform using EasyOCR, OpenCV, SymPy, and Gemini API to extract printed or handwritten equations and generate step-by-step solutions with interactive function plots.',
    problem:
      'Students working from handwritten notes or printed textbooks struggle to translate raw equation photos into reliable, verifiable step-by-step symbolic derivations and graphs.',
    solution:
      'Combined OpenCV preprocessing and EasyOCR extraction with SymPy symbolic computation and Gemini reasoning inside a FastAPI + React interface with Recharts graphing.',
    highlights: [
      'Achieved ~90% OCR recognition accuracy across both printed and handwritten mathematical equations.',
      'Delivered deterministic step-by-step solutions for algebra, calculus, trigonometry, logarithms, and systems of equations.',
      'Built interactive graph visualization modules in React + Recharts alongside symbolic computation in SymPy.',
    ],
    architecture: [
      {
        layer: 'Image Extraction',
        component: 'OpenCV + EasyOCR',
        detail: 'Denoises equation images and extracts mathematical expressions with ~90% accuracy.',
      },
      {
        layer: 'Symbolic & AI Core',
        component: 'SymPy + Gemini API',
        detail: 'Parses expressions into canonical ASTs for exact solving and readable step explanations.',
      },
      {
        layer: 'Backend Bridge',
        component: 'FastAPI',
        detail: 'Orchestrates OCR, symbolic evaluation, and plot point generation.',
      },
      {
        layer: 'Frontend Workspace',
        component: 'React.js + Vite + Recharts',
        detail: 'Displays step-by-step derivations and interactive mathematical graphs.',
      },
    ],
    decisions: [
      {
        title: 'SymPy Verification Alongside LLM Explanations',
        rationale:
          'Grounding algebraic, calculus, and trigonometric steps in SymPy eliminates arithmetic hallucinations while keeping explanations clear.',
      },
    ],
    metrics: [
      { label: 'OCR Accuracy', value: '~90%' },
      { label: 'Math Domains', value: '5+ Topics' },
      { label: 'Symbolic Engine', value: 'SymPy' },
      { label: 'AI Integration', value: 'EasyOCR + Gemini' },
    ],
    stack: [
      'React.js',
      'Vite',
      'FastAPI',
      'SymPy',
      'OpenCV',
      'EasyOCR',
      'Gemini API',
      'Tailwind CSS',
      'Recharts',
    ],
    githubUrl: 'https://github.com/vibhadawar/IntelliSolve',
    accent: 'blue',
    visualType: 'intellisolve',
  },
  {
    slug: 'collabverse-web3-sponsorship',
    title: 'CollabVerse',
    tagline: 'Decentralized Web3 creator-brand sponsorship platform powered by smart contracts',
    category: 'Web3',
    featured: false,
    timeline: 'Web3 Hackathon',
    role: 'Full-Stack & Web3 Developer',
    impactMetric: 'On-chain smart contract escrow',
    summary:
      'Developed a decentralized Web3 sponsorship platform using Solidity and Ethers.js, enabling transparent creator-brand collaborations with MetaMask authentication and IPFS asset storage.',
    problem:
      'Creator-brand sponsorships often suffer from opaque milestone tracking, delayed payouts, and centralized intermediaries.',
    solution:
      'Engineered Solidity smart contracts integrated via Ethers.js, MetaMask wallet auth, IPFS decentralized agreement storage, and dual Creator/Sponsor dashboards in React + Express.',
    highlights: [
      'Implemented transparent smart-contract workflows in Solidity and Ethers.js for creator-brand agreements.',
      'Built responsive Creator and Sponsor dashboards with React and Tailwind CSS.',
      'Integrated MetaMask wallet authentication and IPFS decentralized storage for digital assets and contracts.',
    ],
    architecture: [
      {
        layer: 'Smart Contracts',
        component: 'Solidity + Ethers.js',
        detail: 'Enforces transparent sponsorship agreements and on-chain milestone state.',
      },
      {
        layer: 'Wallet & Storage',
        component: 'MetaMask + IPFS',
        detail: 'Passwordless Web3 authentication and immutable decentralized storage for deliverables.',
      },
      {
        layer: 'App & API',
        component: 'React.js + Node.js + Express.js',
        detail: 'Dedicated Creator and Sponsor dashboards with off-chain metadata indexing.',
      },
    ],
    decisions: [
      {
        title: 'IPFS for Heavy Assets + On-Chain Hashes',
        rationale:
          'Storing sponsorship briefs and digital deliverables on IPFS while anchoring content hashes on-chain keeps gas fees low and agreements tamper-evident.',
      },
    ],
    metrics: [
      { label: 'Auth Layer', value: 'MetaMask' },
      { label: 'Contracts', value: 'Solidity' },
      { label: 'Storage', value: 'IPFS' },
      { label: 'Dashboards', value: 'Creator + Sponsor' },
    ],
    stack: [
      'React.js',
      'Tailwind CSS',
      'Ethers.js',
      'Node.js',
      'Express.js',
      'IPFS',
      'MetaMask',
      'Solidity',
    ],
    githubUrl: 'https://github.com/vibhadawar/stable_coins',
    liveUrl: 'https://stablecoinnn-rf-sk6x.vercel.app/',
    accent: 'cyan',
    visualType: 'collabverse',
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'pos-utkrisht',
    role: 'Senior Member',
    organization: 'Utkrisht – Fine Arts Society, IIIT Lucknow',
    location: 'IIIT Lucknow',
    period: 'Aug 2026 – Present',
    type: 'Leadership',
    summary:
      'Leading society members and student volunteers to design, organize, and execute institute-wide cultural events and exhibitions.',
    achievements: [
      'Directing cross-functional teams of designers and volunteers across campus showcases and art exhibitions.',
      'Coordinating visual design direction, logistics, and end-to-end event execution.',
    ],
    stack: ['Team Leadership', 'Event Operations', 'Visual Design'],
  },
  {
    id: 'pos-mun',
    role: 'Secretariat',
    organization: 'IIIT Lucknow Model United Nations',
    location: 'IIIT Lucknow',
    period: 'Jan 2024 – Aug 2025',
    type: 'Leadership',
    summary:
      'Managed delegate operations, conference logistics, and cross-team execution for institute-level Model United Nations conferences.',
    achievements: [
      'Coordinated delegate registration, scheduling, and committee operations across multi-day institute conferences.',
      'Collaborated with organizing committees to streamline event workflows and communication.',
    ],
    stack: ['Operations', 'Delegate Management', 'Communication'],
  },
]

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: '1,500+ Algorithmic Problems Solved',
    issuer: 'LeetCode · CodeChef · Codeforces',
    year: '2024 – 2026',
    metric: 'LeetCode Knight 1903',
    description:
      '750+ solved on LeetCode (Knight, 1903 max), CodeChef 3-Star (1608 max), and Codeforces Pupil (1343 max).',
  },
  {
    title: 'Global Competitive Contest Ranks',
    issuer: 'CodeChef · LeetCode · Codeforces',
    year: '2025 – 2026',
    metric: 'Rank 180 · 298 Global',
    description:
      'Global ranks 180, 602, 784 in CodeChef Starters 237/230/209; 298, 1781, 2048 in LC Weekly 515/513/512; 2883 in CF Round 31.',
  },
  {
    title: 'AlgoUniversity Tech Fellowship (Stage 2)',
    issuer: 'AlgoUniversity',
    year: '2026',
    metric: 'Top 8% of 250,000+',
    description:
      'Selected for Stage 2 of ATF 2026, ranking among the top 8% of over 250,000 applicants across India.',
  },
  {
    title: 'Aspire For Her × Logitech Hackathon',
    issuer: 'Women Who Master 2026',
    year: '2026',
    metric: 'Zonal Round · 90,231+',
    description:
      'Qualified for the Zonal Round, shortlisted from more than 90,231 registrations nationwide.',
  },
  {
    title: 'Codess.Cafe Mentorship Program',
    issuer: 'Codess.Cafe',
    year: '2025',
    metric: 'Selected from 2,000+',
    description:
      'Selected as a Mentee out of 2,000+ applicants recognizing technical potential and drive in software engineering.',
  },
  {
    title: 'Stem For Her National Scholar',
    issuer: 'United Way Hyderabad',
    year: '2024',
    metric: 'National STEM Scholarship',
    description:
      'Awarded the Stem For Her scholarship among first-year B.Tech students for academic excellence in technology.',
  },
]
