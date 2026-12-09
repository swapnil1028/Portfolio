export const PROFILE = {
  name: 'Swapnil Koli',
  fullName: 'Swapnil Sunil Koli',
  initials: 'SK',
  location: 'Pune, Maharashtra, India',
  institution: 'Vishwakarma Institute of Technology, Pune',
  degree: 'B.Tech in Information Technology',
  cgpa: '8.78',
  email: 'swapnilkoli2035@gmail.com',
  phone: '+91-9699670029',
  github: 'https://github.com/swapnil1028',
  linkedin: 'https://www.linkedin.com/in/swapnil-koli-890690309/',
  leetcode: 'https://leetcode.com/u/swapster1/',
  instagram: 'https://www.instagram.com/swap.says/',
  resumeUrl:
    'https://drive.google.com/file/d/15OAtjRYjGwBnr7P4inTNI_EW94iRefr0/view?usp=sharing',
};

export const EDUCATION_LIST = [
  {
    level: 'B.TECH · UNDERGRADUATE',
    period: '2023 — Present',
    degree: 'B.Tech in Information Technology',
    institution: 'Vishwakarma Institute of Technology, Pune',
    location: 'Pune, India',
    scoreLabel: 'CGPA',
    score: '8.78',
    summary:
      'Studying core computer science fundamentals—OOP, Operating Systems, Computer Networks, and Software Engineering—while building full-stack systems, applied AI pipelines, and Scopus-indexed research.',
  },
  {
    level: '12TH · HSC',
    period: '2022 — 2023',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'D.K.T.E. Society, Ichalkaranji',
    location: 'Ichalkaranji, India',
    scoreLabel: 'Percentage',
    score: '81%',
    summary:
      'Completed higher secondary science education with strong foundations in mathematics and analytical problem-solving.',
  },
  {
    level: '10TH · SSC',
    period: '2020 — 2021',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Jayprabha High School, Jaysingpur',
    location: 'Jaysingpur, India',
    scoreLabel: 'Percentage',
    score: '92.80%',
    summary:
      'Graduated with distinction, sparking an early curiosity in technology and software creation.',
  },
];

export const PUBLICATIONS_LIST = [
  {
    number: '01',
    year: '2025',
    title: 'Deepfake Detection System',
    conference: 'AITC-2025 International Conference',
    organizer: 'Hinweis Research',
    indexing: 'Scopus-Indexed',
    description:
      'Presented and published research on a dual-stream deepfake detection architecture evaluating images, audio, and video using Xception, EfficientNet-B7, OpenCV, and MTCNN with ~91% accuracy and lip-sync inconsistency analysis.',
    tags: ['Computer Vision', 'Xception', 'EfficientNet-B7', 'OpenCV', 'MTCNN'],
  },
  {
    number: '02',
    year: '2024',
    title: 'Counsellor Navigator',
    conference: 'AITC-2024 International Conference',
    organizer: 'Hinweis Research',
    indexing: 'Scopus-Indexed',
    description:
      'Presented and published research on data-driven academic counselling and college prediction systems designed to help students evaluate admission prospects and plan structured career pathways.',
    tags: ['EdTech', 'Predictive Analytics', 'College Counselling', 'Web Systems'],
  },
];

export const FLAGSHIP_PROJECTS = [
  {
    id: 'voice-assistant',
    number: '01',
    category: 'REAL-TIME VOICE AI · FULL-STACK',
    name: 'RAG-Based Real-Time Voice Assistant',
    tagline:
      'Low-latency multilingual voice AI pipeline turning spoken queries into grounded, natural audio responses.',
    problem:
      'Conventional voice bots suffer high round-trip latency, hallucinate without domain grounding, and fail when users switch naturally between regional Indian languages.',
    contribution:
      'Built the full-stack streaming pipeline connecting Groq Whisper speech-to-text, Cohere multilingual embeddings with FAISS vector retrieval over custom datasets, MongoDB + Groq LLM reasoning, and ElevenLabs audio synthesis via WebSockets.',
    stack: [
      'React.js',
      'Node.js',
      'WebSockets',
      'Groq Whisper',
      'FAISS',
      'Cohere',
      'MongoDB',
      'ElevenLabs',
    ],
    features: [
      'Concurrent multilingual voice sessions with auto-detection across Marathi, Hindi, and English',
      'FAISS-backed Vector RAG retrieval over custom ingested PDF/DOCX/JSON datasets',
      'Real-time WebSocket audio streaming paired with REST session orchestration',
      'End-to-end low-latency pipeline from Whisper STT to ElevenLabs turbo TTS',
    ],
    github: 'https://github.com/swapnil1028/RAG-based-voice-Assistant',
    repoLabel: 'swapnil1028/RAG-based-voice-Assistant',
    live: null,
    visualType: 'voice',
  },
  {
    id: 'metrosetu',
    number: '02',
    category: 'SMART MOBILITY · FULL-STACK',
    name: 'MetroSetu — Smart Last-Mile Network',
    tagline:
      'Safety-first urban transit companion bridging metro stations to final destinations with weather-aware routing.',
    problem:
      'Metro commuters face fragmented last-mile options, unpredictable weather detours, and safety concerns when navigating onward transport outside transit hubs.',
    contribution:
      'Co-engineered the full-stack React 19 + Vite frontend and Node.js/Express + MongoDB backend with interactive Leaflet/Google Maps routing, Socket.IO real-time assistance, Framer Motion interactions, and JWT-secured user modes.',
    stack: [
      'React 19',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'Leaflet',
      'Framer Motion',
    ],
    features: [
      'Smart last-mile route planning with auto/shuttle suggestions and real-time location assistance',
      'Dedicated Women Safety Mode, emergency support triggers, and weather-aware routing',
      'Unified Metro + Last-Mile Pass with tailored Corporate and Student modes',
      'Gamified Green Score tracking sustainable commute choices',
    ],
    github: 'https://github.com/swapnil1028/MetroSetu-Frontend',
    repoLabel: 'swapnil1028/MetroSetu-Frontend',
    secondaryGithub: 'https://github.com/swapnil1028/MetroSetu-Backend',
    secondaryLabel: 'MetroSetu-Backend',
    live: null,
    visualType: 'metro',
  },
  {
    id: 'effortml',
    number: '03',
    category: 'ML ENGINEERING · DEVELOPER TOOLS',
    name: 'EffortML — Dual Effort Estimation Engine',
    tagline:
      'Hybrid software effort & timeline predictor uniting COCOMO economics, Function Points, Random Forest ML, and Gemini AI.',
    problem:
      'Software teams frequently miss deadlines because traditional spreadsheets ignore non-linear complexity while codebase scanners cannot estimate greenfield projects before code is written.',
    contribution:
      'Built the TypeScript frontend and Python backend pairing a Random Forest Regressor with classical COCOMO & IFPUG Function Point formulas, live GitHub repository scanning via API, and Gemini AI stack insights.',
    stack: [
      'TypeScript',
      'Python',
      'Random Forest ML',
      'COCOMO / FP',
      'GitHub API',
      'Gemini AI',
    ],
    features: [
      'Dual-stage estimation: scan an existing GitHub repository or input Function Points pre-code',
      'Hybrid Random Forest Regressor with automatic classical fallback for smaller projects',
      'Splits total effort into Planning & Design, Core Development, and Deployment & Testing phases',
      'Context-aware technology explanations powered by Gemini AI',
    ],
    github: 'https://github.com/swapnil1028/Effort-Estimation',
    repoLabel: 'swapnil1028/Effort-Estimation',
    live: null,
    visualType: 'effort',
  },
  {
    id: 'question-paper',
    number: '04',
    category: 'EDTECH · MERN ARCHITECTURE',
    name: 'Automated Question Paper Generator',
    tagline:
      'Rule-driven academic assessment suite generating balanced, duplicate-free exam papers with instant PDF export.',
    problem:
      'Faculty spend hours manually assembling exam papers that satisfy strict section marks, Easy/Medium/Hard ratios, and question-type distributions without repeating questions.',
    contribution:
      'Developed the full-stack MERN platform featuring JWT-protected teacher workflows, subject/chapter question banks, Fisher-Yates pattern-based selection, live paper preview, and formatted jsPDF export.',
    stack: [
      'React.js',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'jsPDF',
    ],
    features: [
      'Custom paper patterns with section-wise marks, difficulty percentages, and MCQ/Short/Long types',
      'Fisher-Yates shuffle selection algorithm with automatic duplicate question prevention',
      'Hierarchical Subject → Chapter → Question Bank management with MCQ option support',
      'Live paper preview, formatted PDF export via jsPDF, and generation history',
    ],
    github: 'https://github.com/swapnil1028/Automated-questionpaper_generator',
    repoLabel: 'swapnil1028/Automated-questionpaper_generator',
    live: null,
    visualType: 'exam',
  },
  {
    id: 'deepfake-detection',
    number: '05',
    category: 'COMPUTER VISION · SCOPUS PUBLISHED',
    name: 'Deepfake Detection System',
    tagline:
      'Dual-stream multimodal forensics interface identifying synthetic manipulations across images, audio, and video.',
    problem:
      'Modern generative media creates subtle facial and audio-visual artifacts that single-stream classifiers miss when evaluating real-world compressed video and lip-sync timing.',
    contribution:
      'Designed the dual-stream detection architecture combining Xception, EfficientNet-B7, OpenCV, and MTCNN face localization, paired with a real-time React interface surfacing bounding boxes, confidence telemetry, and lip-sync inconsistencies. Published at AITC-2025.',
    stack: [
      'React.js',
      'Xception',
      'EfficientNet-B7',
      'OpenCV',
      'MTCNN',
      'Machine Learning',
    ],
    features: [
      'Dual-stream classification achieving ~91% accuracy across image, audio, and video streams',
      'Real-time MTCNN face detection with overlaid bounding boxes and frame telemetry',
      'Confidence score breakdown and temporal lip-sync inconsistency flagging',
      'Peer-reviewed and published at AITC-2025 (Scopus-indexed, Hinweis Research)',
    ],
    github: 'https://github.com/swapnil1028',
    repoLabel: 'github.com/swapnil1028',
    live: null,
    visualType: 'deepfake',
  },
  {
    id: 'forumhub',
    number: '06',
    category: 'COMMUNITY PLATFORM · RELATIONAL BACKEND',
    name: 'ForumHub',
    tagline:
      'Full-stack moderated discussion platform with media posts, granular privacy controls, and admin tooling.',
    problem:
      'Student and developer communities need structured spaces for sharing visual work and feedback with dependable privacy boundaries and moderation controls.',
    contribution:
      'Engineered the React.js client, Express.js REST APIs, MySQL relational database schema, and JWT authentication supporting media uploads, interactive threads, profile dashboards, and an admin panel.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'JWT', 'REST APIs'],
    features: [
      'Rich community posts supporting image and video attachments with likes and comments',
      'JWT-authenticated user accounts with per-post privacy controls',
      'Personal profile dashboards tracking activity and published posts',
      'Dedicated admin console for user management and content moderation',
    ],
    github: 'https://github.com/swapnil1028',
    repoLabel: 'github.com/swapnil1028',
    live: null,
    visualType: 'forum',
  },
];

export const ARCHIVE_REPOS = [
  {
    id: 'college-predictor',
    year: '2024',
    name: 'AI-Based Engineering College Predictor',
    domain: 'Python · HTML · CSS · JavaScript · CSV Datasets',
    summary:
      'Multi-exam cutoff predictor and counselling interface spanning JEE, BITSAT, CLAT, and Pharmacy admissions—complementing the Eduplus Campus internship and AITC-2024 Counsellor Navigator publication.',
    github: 'https://github.com/swapnil1028/AI-based-engineering-college-predictor',
    repoLabel: 'swapnil1028/AI-based-engineering-college-predictor',
  },
  {
    id: 'university-ms',
    year: '2024',
    name: 'University Management System',
    domain: 'Java · OOP · Desktop Architecture',
    summary:
      'Object-oriented Java campus administration suite covering student & faculty records, examination details, marks entry, fee structures, and leave workflows.',
    github: 'https://github.com/swapnil1028/University_management_System',
    repoLabel: 'swapnil1028/University_management_System',
  },
];

export const TECH_ARSENAL = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    description:
      'Component-driven interfaces, interactive data views, mapping, and motion.',
    items: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'HTML5',
      'CSS3',
      'Leaflet',
      'Matplotlib',
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend & AI',
    description:
      'REST APIs, WebSocket streaming, authentication, and applied machine learning.',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Socket.IO / WebSockets',
      'JWT',
      'Machine Learning',
      'RAG & FAISS',
      'Groq Whisper',
      'OpenCV',
      'MTCNN',
      'Xception',
      'EfficientNet-B7',
    ],
  },
  {
    id: 'database',
    index: '03',
    title: 'Database & Tools',
    description:
      'Relational and document persistence paired with version control and deployment.',
    items: ['MySQL', 'MongoDB', 'Git', 'GitHub', 'Postman', 'Vercel'],
  },
  {
    id: 'languages',
    index: '04',
    title: 'Languages',
    description:
      'Core programming languages used across full-stack web, DSA, and ML builds.',
    items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
  },
  {
    id: 'core',
    index: '05',
    title: 'Core Subjects',
    description:
      'Computer science foundations underpinning scalable architecture and systems thinking.',
    items: [
      'OOP',
      'Operating Systems',
      'Computer Networks',
      'Software Engineering',
    ],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    period: 'INTERNSHIP',
    type: 'INDUSTRY EXPERIENCE',
    title: 'AI Software Development Intern',
    org: 'Eduplus Campus (UDNAV Software Services Pvt. Ltd.)',
    highlight: 'EdTech Product Engineering',
    details: [
      'Developed a college prediction platform helping students identify potential colleges based on percentile, with filters for city, category, and rank.',
      'Created personalized career roadmaps to help students explore suitable career paths and plan their future.',
    ],
  },
  {
    period: '2025 — 2026',
    type: 'LEADERSHIP · NSS UNIT A-65',
    title: 'Chairperson & Event Head — Social Welfare & Development Committee',
    org: 'Vishwakarma Institute of Technology, Pune',
    highlight: "Blood-D'26 (2,026 Donors) · PRISM'26",
    details: [
      'Led student teams across community welfare, sustainability, digital literacy, and flagship social initiatives under NSS Unit A-65.',
      "Served as Event Head for Blood-D'26 (25–26 Feb 2026) with Sassoon Hospital across Bibwewadi and Kondhwa campuses, coordinating 350+ volunteers to achieve 2,026 blood donors.",
      "Led committee efforts as Chairperson for PRISM'26 (16–17 Oct 2026), hosting Dr. Prakash Baba Amte, Dr. Mandakini Amte, and Padma Shri Popatrao Pawar.",
    ],
  },
];

export const CREATIVE_STORYTELLING = {
  handle: '@swap.says',
  url: 'https://www.instagram.com/swap.says/',
  headline: 'Traveling, Storytelling & swap.says',
  intro:
    'Outside software engineering, my creative energy lives at the intersection of traveling and storytelling—stepping out of routine, exploring unfamiliar trails, and paying attention to the people, history, and everyday rhythms that give a place its soul.',
  voice:
    'Through swap.says, my Marathi-language travel and cultural storytelling channel on Instagram, I blend raw first-person narration, authentic Kolhapuri dialect, and dry observational humor. Handling the entire pipeline end-to-end—on-ground exploration, visual framing, narrative scripting, voiceover delivery, and pacing—keeps me adaptable and teaches me how to distill complex ideas with clarity and empathy.',
  stats: [
    { value: '1.6M+', label: 'Organic Views', sub: 'Marathi travel & culture reels' },
    { value: '1,150+', label: 'Followers', sub: 'Community on Instagram' },
    { value: '1.1M+', label: 'Panhala Reel', sub: 'Flagship fort narrative' },
    { value: '450K+', label: 'Rajgad Story', sub: 'Overnight trek reel' },
  ],
  craft: [
    'On-Ground Exploration',
    'Visual Framing',
    'Narrative Scripting',
    'Voiceover Direction',
  ],
  dispatches: [
    {
      id: 'panhala',
      index: '01',
      place: 'Panhala Fort',
      region: 'Kolhapur, Maharashtra',
      metric: '1.1M+ Views',
      angle: 'Regional Heritage & Narrative History',
      note: 'Unpacking the layered history and quiet stone corridors of Panhala in authentic Kolhapuri dialect—turning centuries of Maratha heritage into a vivid first-person story.',
    },
    {
      id: 'rajgad',
      index: '02',
      place: 'Rajgad Fort',
      region: 'Sahyadri Ranges, Pune',
      metric: '450K+ Views',
      angle: 'Overnight Trek Chronicle',
      note: 'Scripted from an overnight ascent—capturing the raw stillness of the ridge at dawn, trail fatigue, and observational humor along the climb.',
    },
    {
      id: 'khidrapur',
      index: '03',
      place: 'Khidrapur (Koppeshwar)',
      region: 'Kolhapur District',
      metric: 'Heritage Reel',
      angle: 'Architecture & Visual Detail',
      note: 'Framing the intricate stone carvings and forgotten craftsmanship people often walk past without noticing.',
    },
    {
      id: 'shahu',
      index: '04',
      place: 'Shahu Stadium',
      region: 'Kolhapur, Maharashtra',
      metric: 'Culture Reel',
      angle: 'Grassroots Football Culture',
      note: 'Documenting the raw energy, chants, and multi-generational passion behind Kolhapur’s local football ecosystem.',
    },
    {
      id: 'mandai',
      index: '05',
      place: 'Mahatma Phule Mandai',
      region: 'Pune, Maharashtra',
      metric: 'Street Story',
      angle: 'Human-Interest & Everyday Rhythm',
      note: 'Observing the early-morning choreography, vendors, and unscripted conversations inside Pune’s iconic market.',
    },
  ],
};

export const LEADERSHIP_IMPACT = {
  organization: 'Social Welfare & Development Committee (SW&D)',
  unit: 'NSS Unit A-65 · Vishwakarma Institute of Technology, Pune',
  motto: 'Help One, Inspire Many',
  vision: 'Empowering Society, Transforming Lives',
  overview:
    'A student-led organization at VIT Pune dedicated to community service, sustainable development, healthcare welfare, and digital literacy beyond campus life.',
  focusAreas: [
    {
      name: 'Community Development',
      detail: 'Rural outreach, NSS residential camps, and local support programs.',
    },
    {
      name: 'Education & Digital Literacy',
      detail: 'Aatmabodh — helping women and senior citizens navigate digital tools.',
    },
    {
      name: 'Healthcare & Welfare',
      detail: 'Large-scale blood donation drives and health awareness campaigns.',
    },
    {
      name: 'Environment & Public Service',
      detail: 'Go Green, Swachha Pune, voting awareness, and Police Mitra support.',
    },
  ],
  dimensions: [
    {
      id: 'chairperson',
      index: '01',
      role: 'Chairperson',
      title: 'Social Welfare & Development Committee',
      period: 'VIT Pune · NSS Unit A-65',
      metricValue: 'NSS A-65',
      metricLabel: 'Student-Led Organization',
      summary:
        'Leading a student organization focused on community welfare, social awareness, and sustainable development across campus and local communities.',
      contributions: [
        'Lead and mentor committee members, delegate responsibilities across teams, and guide overall committee direction.',
        'Translate social welfare ideas into structured, actionable initiatives while managing resources and resolving on-ground challenges.',
        'Coordinate across internal teams and external stakeholders to drive community participation in programs such as Blood-D, Aatmabodh, and Utkarsh.',
      ],
    },
    {
      id: 'blood-d',
      index: '02',
      role: 'Event Head',
      title: "Blood-D'26 — Blood Donation Drive",
      period: '25–26 February 2026 · Bibwewadi & Kondhwa Campuses',
      metricValue: '2,026',
      metricLabel: 'Donors · 350+ Volunteers',
      summary:
        'Led operational planning and on-ground execution of one of the largest student-led blood donation drives in collaboration with Sassoon Hospital, achieving 2,026 donors (highest among SPPU-affiliated colleges).',
      contributions: [
        'Coordinated multiple student teams and 350+ volunteers across both Bibwewadi and Kondhwa campuses.',
        'Managed end-to-end operational planning, logistical arrangements, and time-sensitive on-ground execution.',
        'Maintained seamless coordination between volunteers, student organizers, and medical teams under high-volume event conditions.',
      ],
    },
    {
      id: 'prism',
      index: '03',
      role: 'Chairperson',
      title: "PRISM'26 — Flagship Social Innovation Conference",
      period: '16–17 October 2026 · Public Reform, Innovation, Sustainability & Management',
      metricValue: '07',
      metricLabel: 'Event Verticals · Multi-College NSS',
      summary:
        'Led the committee in organizing its flagship conference uniting distinguished social reformers, NGOs, educators, and student communities around public reform and sustainability.',
      contributions: [
        'Oversaw multiple event verticals — Sociothon, Social Ideathon, Technical Hackathon, The Youth Floor, The Open Mind – Unmute, Kalakriti, and Vishwa-Aakhyan.',
        'Coordinated cross-functional teams, delegated responsibilities, and tracked execution milestones across all tracks.',
        'Facilitated collaboration among participating NSS units and hosted Padma Shri Dr. Prakash Baba Amte, Dr. Mandakini Amte, and Padma Shri Popatrao Pawar.',
      ],
      guests: [
        'Padma Shri Dr. Prakash Baba Amte',
        'Dr. Mandakini Amte',
        'Padma Shri Popatrao Pawar',
      ],
      verticals: [
        'Sociothon',
        'Social Ideathon',
        'Technical Hackathon',
        'The Youth Floor',
        'The Open Mind – Unmute',
        'Kalakriti',
        'Vishwa-Aakhyan',
      ],
    },
  ],
  links: [
    { label: 'SW&D Official Website', url: 'https://swd.vit.edu/' },
    {
      label: "Blood-D Official Page",
      url: 'https://swd.vit.edu/flagship/blood-d/blood.html',
    },
    {
      label: 'SW&D LinkedIn',
      url: 'https://in.linkedin.com/company/vitsocials',
    },
    {
      label: 'SW&D YouTube',
      url: 'https://www.youtube.com/@vitsocials',
    },
  ],
};
