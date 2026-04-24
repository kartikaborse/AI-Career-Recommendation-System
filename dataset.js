const CAREER_DATASET = [
  // ── TECHNOLOGY ──────────────────────────────────────────
  {
    id: 1, title: "Data Scientist", icon: "📊", stream: "Technology",
    description: "Analyze complex data using ML and statistics.",
    skills: ["python", "machine learning", "statistics", "sql", "r", "numpy", "pandas", "tensorflow", "deep learning"],
    interests: ["ai", "data", "research", "mathematics", "analytics", "science"],
    education: ["btech", "mtech", "bsc", "msc", "phd"],
    salary: "₹8–30 LPA",
    courses: ["Machine Learning – Coursera (Andrew Ng)", "Data Science – Johns Hopkins", "Python for Data Science – IBM"]
  },
  {
    id: 2, title: "Full Stack Web Developer", icon: "🌐", stream: "Technology",
    description: "Build end-to-end web applications.",
    skills: ["html", "css", "javascript", "react", "nodejs", "sql", "mongodb", "php", "git", "typescript"],
    interests: ["web", "design", "technology", "startups", "programming", "ui"],
    education: ["any", "diploma", "btech", "bca", "12th"],
    salary: "₹5–25 LPA",
    courses: ["Web Dev Bootcamp – Udemy", "Full Stack Open – Helsinki", "React – Meta/Coursera"]
  },
  {
    id: 3, title: "AI / ML Engineer", icon: "🤖", stream: "Technology",
    description: "Design and deploy production AI/ML systems.",
    skills: ["python", "tensorflow", "pytorch", "machine learning", "deep learning", "mlops", "docker", "kubernetes", "nlp"],
    interests: ["ai", "research", "automation", "technology", "robotics", "science"],
    education: ["btech", "mtech", "phd", "msc"],
    salary: "₹12–50 LPA",
    courses: ["Deep Learning Specialization – Coursera", "MLOps – Google Cloud", "Practical DL – fast.ai"]
  },
  {
    id: 4, title: "Cybersecurity Analyst", icon: "🔐", stream: "Technology",
    description: "Protect systems from digital threats.",
    skills: ["networking", "linux", "python", "ethical hacking", "security", "firewall", "cryptography", "penetration testing"],
    interests: ["security", "technology", "problem solving", "hacking", "privacy"],
    education: ["btech", "bca", "diploma", "any"],
    salary: "₹6–20 LPA",
    courses: ["Google Cybersecurity Certificate", "CEH – EC-Council", "CompTIA Security+"]
  },
  {
    id: 5, title: "UI/UX Designer", icon: "🎨", stream: "Technology",
    description: "Create intuitive digital user experiences.",
    skills: ["figma", "adobe xd", "design", "user research", "prototyping", "css", "wireframing", "photoshop"],
    interests: ["design", "creativity", "user experience", "art", "web", "aesthetics"],
    education: ["any", "bdes", "btech", "diploma", "12th"],
    salary: "₹4–18 LPA",
    courses: ["Google UX Design – Coursera", "IDF Course", "Figma Masterclass – Udemy"]
  },
  {
    id: 6, title: "Cloud Solutions Architect", icon: "☁️", stream: "Technology",
    description: "Design scalable cloud infrastructure.",
    skills: ["aws", "azure", "gcp", "docker", "kubernetes", "linux", "networking", "terraform", "python"],
    interests: ["technology", "infrastructure", "scalability", "devops", "automation"],
    education: ["btech", "mtech", "any"],
    salary: "₹15–45 LPA",
    courses: ["AWS Solutions Architect – A Cloud Guru", "GCP Associate – Coursera", "AZ-900 – Microsoft"]
  },
  {
    id: 7, title: "DevOps Engineer", icon: "⚙️", stream: "Technology",
    description: "Bridge dev and ops through automation.",
    skills: ["docker", "kubernetes", "linux", "jenkins", "git", "python", "bash", "terraform", "ansible", "aws"],
    interests: ["automation", "devops", "infrastructure", "technology", "efficiency"],
    education: ["btech", "diploma", "any"],
    salary: "₹8–30 LPA",
    courses: ["DevOps Bootcamp – Udemy", "Kubernetes – Linux Foundation", "CI/CD with Jenkins"]
  },
  {
    id: 8, title: "Mobile App Developer", icon: "📱", stream: "Technology",
    description: "Build iOS and Android apps.",
    skills: ["flutter", "react native", "kotlin", "swift", "java", "dart", "firebase", "javascript"],
    interests: ["mobile", "technology", "startups", "programming", "design", "apps"],
    education: ["btech", "bca", "diploma", "any"],
    salary: "₹6–22 LPA",
    courses: ["Flutter & Dart – Udemy", "Android – Google/Coursera", "iOS – Stanford"]
  },
  {
    id: 9, title: "Game Developer", icon: "🎮", stream: "Technology",
    description: "Design and develop video games.",
    skills: ["unity", "c++", "c#", "game design", "javascript", "python", "3d modeling"],
    interests: ["gaming", "technology", "design", "creativity", "storytelling"],
    education: ["btech", "any", "diploma"],
    salary: "₹5–25 LPA",
    courses: ["Game Dev with Unity – Udemy", "C# for Game Dev – Coursera", "Unreal Engine – Epic Games"]
  },
  {
    id: 10, title: "Robotics Engineer", icon: "🦾", stream: "Technology",
    description: "Design robots and automation systems.",
    skills: ["robotics", "electronics", "python", "c++", "ros", "matlab", "embedded systems", "automation"],
    interests: ["robots", "automation", "technology", "engineering", "ai", "science"],
    education: ["btech", "mtech"],
    salary: "₹8–30 LPA",
    courses: ["Robotics – Coursera", "ROS for Beginners – Udemy", "Autonomous Robots – edX"]
  },
  {
    id: 11, title: "Business Analyst", icon: "📈", stream: "Technology",
    description: "Analyze business processes for strategy.",
    skills: ["excel", "sql", "power bi", "communication", "data analysis", "statistics", "tableau", "problem solving"],
    interests: ["business", "analytics", "management", "data", "strategy", "finance"],
    education: ["any", "bba", "mba", "btech", "bcom"],
    salary: "₹5–20 LPA",
    courses: ["Business Analytics – Wharton", "Power BI – Microsoft Learn", "SQL for BAs – Udemy"]
  },
  {
    id: 12, title: "Digital Marketing Analyst", icon: "📣", stream: "Commerce",
    description: "Drive online brand growth with data.",
    skills: ["seo", "google analytics", "social media", "content marketing", "excel", "communication", "advertising"],
    interests: ["marketing", "branding", "creativity", "business", "communication", "social media"],
    education: ["any", "bba", "mba", "12th", "ba"],
    salary: "₹3–12 LPA",
    courses: ["Google Digital Marketing Certificate", "Meta Social Media – Coursera", "SEO – Moz Academy"]
  },

  // ── SCIENCE ──────────────────────────────────────────────
  {
    id: 13, title: "Doctor (MBBS / MD)", icon: "🩺", stream: "Science",
    description: "Diagnose and treat patients, improving health and saving lives.",
    skills: ["biology", "anatomy", "diagnosis", "patient care", "medical knowledge", "pharmacology", "surgery"],
    interests: ["healthcare", "biology", "helping people", "science", "medicine"],
    education: ["mbbs", "md", "phd"],
    salary: "₹6–25 LPA",
    courses: ["MBBS Degree", "Clinical Training", "Medical Internships"]
  },
  {
    id: 14, title: "Pharmacist", icon: "💊", stream: "Science",
    description: "Prepare and dispense medicines and guide patients on usage.",
    skills: ["chemistry", "pharmacology", "medicine", "biology", "attention to detail", "research"],
    interests: ["healthcare", "chemistry", "research", "science", "medicine"],
    education: ["bpharm", "mpharm"],
    salary: "₹3–10 LPA",
    courses: ["B.Pharm Degree", "Drug Research – Coursera", "Clinical Pharmacology – edX"]
  },
  {
    id: 15, title: "Biotechnologist", icon: "🧬", stream: "Science",
    description: "Use biological systems to develop products in healthcare and agriculture.",
    skills: ["biology", "genetics", "lab skills", "research", "chemistry", "molecular biology", "bioinformatics"],
    interests: ["science", "research", "biology", "genetics", "healthcare"],
    education: ["bsc", "msc", "phd"],
    salary: "₹4–15 LPA",
    courses: ["Biotechnology – Coursera", "Genetics – edX", "Bioinformatics – UCSD"]
  },
  {
    id: 16, title: "Environmental Scientist", icon: "🌿", stream: "Science",
    description: "Study and protect the environment from pollution and climate change.",
    skills: ["biology", "chemistry", "research", "data analysis", "gis", "fieldwork", "ecology"],
    interests: ["environment", "nature", "science", "sustainability", "research", "climate"],
    education: ["bsc", "msc", "phd"],
    salary: "₹4–12 LPA",
    courses: ["Environmental Science – Coursera", "Climate Change – edX", "GIS Fundamentals – ESRI"]
  },
  {
    id: 17, title: "Aerospace Engineer", icon: "🚀", stream: "Science",
    description: "Design and build aircraft, spacecraft, and related systems.",
    skills: ["mathematics", "physics", "cad", "matlab", "aerodynamics", "programming", "c++"],
    interests: ["aviation", "space", "engineering", "science", "technology", "mathematics"],
    education: ["btech", "mtech"],
    salary: "₹8–30 LPA",
    courses: ["Aerospace Engineering – MIT OCW", "MATLAB – Coursera", "Aerodynamics – edX"]
  },
  {
    id: 18, title: "Forensic Scientist", icon: "🔬", stream: "Science",
    description: "Analyze physical evidence to solve crimes.",
    skills: ["biology", "chemistry", "attention to detail", "research", "lab skills", "critical thinking"],
    interests: ["science", "crime", "investigation", "biology", "chemistry", "justice"],
    education: ["bsc", "msc"],
    salary: "₹4–14 LPA",
    courses: ["Forensic Science – Coursera", "Crime Scene Investigation – FutureLearn", "DNA Analysis – edX"]
  },
  {
    id: 19, title: "Psychologist / Counsellor", icon: "🧠", stream: "Science",
    description: "Understand human behaviour and provide mental health support.",
    skills: ["communication", "empathy", "research", "counselling", "observation", "psychology"],
    interests: ["human behaviour", "mental health", "helping people", "science", "research"],
    education: ["ba", "ma", "msc", "phd"],
    salary: "₹4–20 LPA",
    courses: ["Psychology – Yale (Coursera)", "Counselling Skills – FutureLearn", "CBT Therapy – Udemy"]
  },

  // ── COMMERCE ─────────────────────────────────────────────
  {
    id: 20, title: "Chartered Accountant (CA)", icon: "📋", stream: "Commerce",
    description: "Manage financial records, taxation, and auditing for businesses.",
    skills: ["accounting", "taxation", "finance", "excel", "auditing", "tally", "gst", "financial reporting"],
    interests: ["finance", "business", "numbers", "taxation", "accounting"],
    education: ["ca", "bcom", "mba"],
    salary: "₹7–30 LPA",
    courses: ["CA Foundation, Inter, Final – ICAI", "Accounting – Coursera", "Tally ERP – Udemy"]
  },
  {
    id: 21, title: "Investment Banker", icon: "💰", stream: "Commerce",
    description: "Help companies raise capital and manage financial assets.",
    skills: ["finance", "analysis", "excel", "valuation", "financial modelling", "communication", "economics"],
    interests: ["finance", "markets", "business", "investment", "economics"],
    education: ["mba", "bcom", "bba"],
    salary: "₹10–50 LPA",
    courses: ["Investment Banking – Coursera", "Financial Modelling – CFI", "CFA Program – CFA Institute"]
  },
  {
    id: 22, title: "Human Resource Manager", icon: "👥", stream: "Commerce",
    description: "Manage recruitment, employee relations, and organizational culture.",
    skills: ["communication", "management", "recruitment", "leadership", "negotiation", "empathy"],
    interests: ["people", "business", "management", "culture", "organisations"],
    education: ["mba", "bba"],
    salary: "₹5–20 LPA",
    courses: ["HR Management – Coursera", "People Management – IIM (edX)", "SHRM Certification"]
  },
  {
    id: 23, title: "Supply Chain Manager", icon: "🚚", stream: "Commerce",
    description: "Oversee procurement, logistics, and distribution networks.",
    skills: ["logistics", "excel", "erp", "communication", "negotiation", "data analysis", "supply chain"],
    interests: ["business", "logistics", "management", "operations", "economics"],
    education: ["mba", "bba", "btech"],
    salary: "₹6–22 LPA",
    courses: ["Supply Chain – Coursera (Rutgers)", "Logistics – edX", "SAP SCM – Udemy"]
  },
  {
    id: 24, title: "Financial Planner / Advisor", icon: "💹", stream: "Commerce",
    description: "Help individuals and firms plan investments and financial goals.",
    skills: ["finance", "excel", "communication", "investment", "risk analysis", "economics", "taxation"],
    interests: ["finance", "investment", "helping people", "economics", "business"],
    education: ["bcom", "mba", "bba", "any"],
    salary: "₹5–18 LPA",
    courses: ["Personal Finance – Coursera", "CFP Certification", "Investment Analysis – edX"]
  },
  {
    id: 25, title: "Entrepreneur / Startup Founder", icon: "🚀", stream: "Commerce",
    description: "Launch and scale your own business venture.",
    skills: ["leadership", "communication", "problem solving", "marketing", "finance", "networking"],
    interests: ["startups", "business", "innovation", "technology", "creativity"],
    education: ["any"],
    salary: "Variable",
    courses: ["Entrepreneurship – Stanford (Coursera)", "Startup School – YC", "Lean Startup – Udemy"]
  },

  // ── ARTS / HUMANITIES ────────────────────────────────────
  {
    id: 26, title: "Journalist", icon: "📰", stream: "Arts",
    description: "Report news and provide information to the public.",
    skills: ["writing", "communication", "research", "interviewing", "editing", "storytelling"],
    interests: ["media", "news", "writing", "social issues", "communication"],
    education: ["ba", "journalism", "any"],
    salary: "₹3–12 LPA",
    courses: ["Journalism – Coursera", "News Writing – FutureLearn", "Digital Journalism – Knight Center"]
  },
  {
    id: 27, title: "Graphic Designer", icon: "🖌️", stream: "Arts",
    description: "Create visual content for branding, marketing, and media.",
    skills: ["photoshop", "illustrator", "design", "typography", "color theory", "branding", "figma"],
    interests: ["art", "creativity", "design", "branding", "visual communication"],
    education: ["any", "bdes"],
    salary: "₹3–15 LPA",
    courses: ["Graphic Design – Canva / Udemy", "Adobe CC – LinkedIn Learning", "Branding – Skillshare"]
  },
  {
    id: 28, title: "Content Writer / Copywriter", icon: "✍️", stream: "Arts",
    description: "Write blogs, articles, and persuasive copy for brands.",
    skills: ["writing", "seo", "research", "editing", "storytelling", "communication"],
    interests: ["writing", "creativity", "language", "literature", "marketing"],
    education: ["any", "ba"],
    salary: "₹2–10 LPA",
    courses: ["Content Writing – Udemy", "Copywriting – AWAI", "SEO Writing – HubSpot"]
  },
  {
    id: 29, title: "Fashion Designer", icon: "👗", stream: "Arts",
    description: "Design clothing, accessories, and textiles.",
    skills: ["fashion design", "sketching", "sewing", "creativity", "trend analysis", "photoshop"],
    interests: ["fashion", "art", "creativity", "design", "aesthetics"],
    education: ["any", "bdes", "diploma"],
    salary: "₹3–20 LPA",
    courses: ["Fashion Design – Coursera", "Pattern Making – Udemy", "Fashion Business – Parsons (edX)"]
  },
  {
    id: 30, title: "Social Worker / NGO Professional", icon: "🤝", stream: "Arts",
    description: "Work towards social welfare, community development, and human rights.",
    skills: ["communication", "empathy", "leadership", "research", "fundraising", "management"],
    interests: ["social issues", "helping people", "community", "human rights", "development"],
    education: ["ba", "ma", "bsw", "msw", "any"],
    salary: "₹3–10 LPA",
    courses: ["Social Work – Coursera", "NGO Management – edX", "Community Development – FutureLearn"]
  },
  {
    id: 31, title: "Film / Video Editor", icon: "🎬", stream: "Arts",
    description: "Edit raw footage into polished films, ads, and digital content.",
    skills: ["premiere pro", "after effects", "editing", "storytelling", "color grading", "davinci resolve"],
    interests: ["film", "creativity", "media", "storytelling", "art"],
    education: ["any", "diploma", "ba"],
    salary: "₹3–18 LPA",
    courses: ["Video Editing – Udemy", "After Effects – LinkedIn Learning", "Filmmaking – Coursera"]
  },
  {
    id: 32, title: "Lawyer / Legal Advisor", icon: "⚖️", stream: "Arts",
    description: "Provide legal advice, represent clients, and interpret law.",
    skills: ["research", "communication", "critical thinking", "writing", "negotiation", "law"],
    interests: ["law", "justice", "politics", "social issues", "research"],
    education: ["llb", "ba", "any"],
    salary: "₹5–30 LPA",
    courses: ["Introduction to Law – Coursera", "Contract Law – edX", "LLB Degree – University"]
  },

  // ── GOVERNMENT / PUBLIC SERVICE ───────────────────────────
  {
    id: 33, title: "Civil Services (IAS/IPS/IFS)", icon: "🏛️", stream: "Government",
    description: "Serve the country through administrative and policy roles.",
    skills: ["general knowledge", "decision making", "leadership", "communication", "management", "writing"],
    interests: ["government", "public service", "leadership", "social issues", "policy"],
    education: ["any"],
    salary: "₹8–20 LPA",
    courses: ["UPSC Preparation – Unacademy", "Polity – Laxmikanth", "Current Affairs – The Hindu"]
  },
  {
    id: 34, title: "Defence / Armed Forces Officer", icon: "🎖️", stream: "Government",
    description: "Serve in the Indian Army, Navy, or Air Force.",
    skills: ["leadership", "physical fitness", "discipline", "teamwork", "decision making", "communication"],
    interests: ["defence", "patriotism", "leadership", "adventure", "public service"],
    education: ["12th", "any"],
    salary: "₹7–18 LPA",
    courses: ["NDA / CDS Preparation", "AFCAT Coaching – Unacademy", "SSB Interview Prep"]
  },
  {
    id: 35, title: "Teacher / Professor", icon: "📚", stream: "Government",
    description: "Educate students at school, college, or university level.",
    skills: ["communication", "teaching", "subject knowledge", "patience", "curriculum design", "research"],
    interests: ["education", "helping people", "research", "knowledge sharing"],
    education: ["ba", "bsc", "btech", "ma", "msc", "mtech", "phd", "bed"],
    salary: "₹3–15 LPA",
    courses: ["B.Ed Degree", "Teaching Methodologies – Coursera", "Subject Specialisation – edX"]
  }
];

/* ============================================================
   COURSE DATASET
   FIX: COURSE_DATASET was missing entirely — now defined here
   ============================================================ */
const COURSE_DATASET = [
  { id: 1,  name: "Machine Learning – Andrew Ng",     platform: "Coursera",       level: "Intermediate", tags: ["machine learning", "ai", "python", "statistics"] },
  { id: 2,  name: "Full Stack Web Dev Bootcamp",       platform: "Udemy",          level: "Beginner",     tags: ["html", "css", "javascript", "nodejs", "web"] },
  { id: 3,  name: "Deep Learning Specialization",      platform: "Coursera",       level: "Advanced",     tags: ["deep learning", "tensorflow", "ai", "neural networks"] },
  { id: 4,  name: "Google UX Design Certificate",      platform: "Coursera",       level: "Beginner",     tags: ["design", "ux", "figma", "user research", "wireframing"] },
  { id: 5,  name: "AWS Solutions Architect",           platform: "A Cloud Guru",   level: "Intermediate", tags: ["aws", "cloud", "architecture", "devops"] },
  { id: 6,  name: "Python for Data Science",           platform: "IBM/Coursera",   level: "Beginner",     tags: ["python", "data", "data analysis", "pandas"] },
  { id: 7,  name: "Google Cybersecurity Certificate",  platform: "Coursera",       level: "Beginner",     tags: ["security", "networking", "cybersecurity", "linux"] },
  { id: 8,  name: "DevOps Bootcamp",                   platform: "Udemy",          level: "Intermediate", tags: ["docker", "kubernetes", "devops", "automation"] },
  { id: 9,  name: "Business Analytics – Wharton",      platform: "Coursera",       level: "Intermediate", tags: ["business", "analytics", "excel", "strategy"] },
  { id: 10, name: "Flutter & Dart Complete Course",    platform: "Udemy",          level: "Intermediate", tags: ["flutter", "mobile", "dart", "apps"] },
  { id: 11, name: "Financial Modelling & Valuation",   platform: "CFI",            level: "Intermediate", tags: ["finance", "excel", "accounting", "valuation", "investment"] },
  { id: 12, name: "Graphic Design Masterclass",        platform: "Udemy",          level: "Beginner",     tags: ["design", "photoshop", "illustrator", "branding", "creativity"] },
  { id: 13, name: "Content & Copywriting",             platform: "Udemy",          level: "Beginner",     tags: ["writing", "copywriting", "seo", "content marketing"] },
  { id: 14, name: "Psychology – Science of Well-Being",platform: "Yale/Coursera",  level: "Beginner",     tags: ["psychology", "mental health", "human behaviour", "counselling"] },
  { id: 15, name: "NLP with Transformers",             platform: "Hugging Face",   level: "Advanced",     tags: ["nlp", "transformers", "python", "ai", "machine learning"] },
  { id: 16, name: "React Complete Guide",              platform: "Udemy",          level: "Intermediate", tags: ["react", "javascript", "frontend", "web", "programming"] },
  { id: 17, name: "Entrepreneurship – Stanford",       platform: "Coursera",       level: "Beginner",     tags: ["entrepreneurship", "startups", "business", "innovation"] },
  { id: 18, name: "HR Management Specialization",      platform: "Coursera",       level: "Intermediate", tags: ["hr", "management", "recruitment", "leadership", "people"] },
  { id: 19, name: "Environmental Science",             platform: "edX",            level: "Beginner",     tags: ["environment", "biology", "ecology", "science", "sustainability"] },
  { id: 20, name: "Video Editing with Premiere Pro",   platform: "Udemy",          level: "Beginner",     tags: ["editing", "film", "premiere pro", "storytelling", "creativity"] }
];

/* ============================================================
   EDUCATION HIERARCHY
   ============================================================ */
const EDU_HIERARCHY = {
  "10th": 1, "12th": 2, "diploma": 3,
  "bca": 4, "bba": 4, "bsc": 4, "ba": 4, "bcom": 4, "bdes": 4,
  "btech": 5, "llb": 5, "bed": 4,
  "mbbs": 6, "bpharm": 5, "ca": 6,
  "msc": 6, "ma": 6, "mba": 6, "mtech": 6, "mpharm": 6,
  "phd": 7, "md": 7, "journalism": 4, "bsw": 4, "msw": 6,
  "any": 0
};
