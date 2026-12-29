import { PortfolioData } from "@/types/portfolio";

export const portfolioData: PortfolioData = {
  identity: {
    fullName: "Singireddy Geetha Sri Vara Lakshmi",
    professionalName: "Geetha Sri Singireddy",
    initials: "GSS",
    headline:
      "AI & Machine Learning Undergraduate | Software Developer | Generative AI Enthusiast",
    heroGreeting: "Hello, I'm Geetha Sri.",
    heroTagline: "Building Intelligent Solutions Through AI & Code.",
    heroDescription:
      "An AI & Machine Learning enthusiast and software developer passionate about turning ideas into intelligent, practical, and user-friendly applications.",
    rotatingRoles: [
      "AI & Machine Learning",
      "Generative AI",
      "NLP & LLMs",
      "Software Development",
      "Full-Stack Development",
    ],
    openToOpportunities: true,
    opportunityStatusText: "Open to Opportunities",
    location: "Gudlavalleru / Eluru, Andhra Pradesh, India",
    portraitPlaceholderNote:
      "Replace with your portrait at public/images/portrait.jpg and set portraitImagePath in src/data/portfolio.ts",
    // Set portraitImagePath: "/images/portrait.jpg" once you add your photo in public/images/portrait.jpg
    portraitImagePath: "C:\Users\ADMIN\Downloads\photo.jpeg",
    resumePath: "/Geetha_Sri_Singireddy_Resume.pdf",
    resumeFileName: "Geetha_Sri_Singireddy_Resume.pdf",
  },

  contact: {
    email: "singireddygeethasri@gmail.com",
    phone: "+91 6302920937",
    linkedin: "https://www.linkedin.com/in/geetha-sri-singireddy-a3278729b",
    github: "https://github.com/geethasri22",
    leetcode: "https://leetcode.com/u/singireddyGeethasri/",
    heading: "Have an Idea? Let's Connect.",
    description:
      "I'm always excited to connect with people who are building meaningful technology, exploring AI, or looking for innovative software solutions. Let's start a conversation.",
  },

  about: {
    heading: "More Than Just Code.",
    paragraphs: [
      "I am a final-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Seshadri Rao Gudlavalleru Engineering College (2023–2027), maintaining an 8.69/10 CGPA (86.90% up to the 6th semester).",
      "My curiosity sits at the intersection of intelligent systems and thoughtful software engineering—whether that means engineering multi-layered phishing defenses with LLMs, building bilingual educational chatbots for government-school students, or designing ServiceNow enterprise workflows.",
      "Across real-world projects and internships with SmartBridge × IBM, 1M1B Foundation × IBM SkillsBuild, and NullClass, I enjoy turning emerging research in Generative AI, RAG, NLP, and AI Agents into dependable, human-centered applications.",
      "Beyond writing code, I have led cross-functional student teams—serving as Team Lead for MENTO and Team Healing Bytes at the Anveshana2K26 National Hackathon—and earned ServiceNow CSA and CAD certifications alongside continuous learning in cloud and security.",
    ],
    careerInterests: [
      "AI/ML Engineer",
      "Machine Learning Engineer",
      "Generative AI Developer",
      "NLP Engineer",
      "Software Developer",
      "Application Developer",
      "Python Developer",
      "Full-Stack Developer",
    ],
    stats: [
      {
        value: "8.69/10",
        label: "CGPA (86.90%)",
        detail: "Up to 6th Semester · CSE (AI & ML)",
      },
      {
        value: "2023–2027",
        label: "B.Tech Program",
        detail: "Seshadri Rao Gudlavalleru Engineering College",
      },
      {
        value: "AI & Software",
        label: "Applied Systems",
        detail: "LLMs, NLP, Full-Stack & ServiceNow Projects",
      },
      {
        value: "CSA & CAD",
        label: "ServiceNow Certified",
        detail: "System Administrator & Application Developer",
      },
    ],
  },

  skills: [
    // Programming
    { name: "Python", category: "Programming", iconName: "Terminal", subtitle: "AI, ML & Backend" },
    { name: "Java", category: "Programming", iconName: "Code2", subtitle: "Object-Oriented Systems" },
    { name: "C", category: "Programming", iconName: "Cpu", subtitle: "Foundational Programming" },

    // Web Development
    { name: "HTML", category: "Web Development", iconName: "FileCode2", subtitle: "Semantic Markup" },
    { name: "CSS", category: "Web Development", iconName: "Palette", subtitle: "Responsive Layouts" },
    { name: "JavaScript", category: "Web Development", iconName: "Braces", subtitle: "Interactive Frontend" },
    { name: "React.js", category: "Web Development", iconName: "Atom", subtitle: "Component UI" },
    { name: "Next.js", category: "Web Development", iconName: "Layers", subtitle: "App Router & Full-Stack" },
    { name: "Tailwind CSS", category: "Web Development", iconName: "Wind", subtitle: "Utility Design System" },
    { name: "Node.js", category: "Web Development", iconName: "Server", subtitle: "Backend Runtime" },

    // AI & Machine Learning
    { name: "Machine Learning", category: "AI & Machine Learning", iconName: "BrainCircuit", subtitle: "Supervised & Evaluation" },
    { name: "Deep Learning", category: "AI & Machine Learning", iconName: "Network", subtitle: "Neural Architectures" },
    { name: "NLP", category: "AI & Machine Learning", iconName: "MessageSquareText", subtitle: "Text & Language Processing" },
    { name: "Generative AI", category: "AI & Machine Learning", iconName: "Sparkles", subtitle: "Foundation Model Apps" },
    { name: "Large Language Models", category: "AI & Machine Learning", iconName: "Bot", subtitle: "Reasoning & Semantic Analysis" },
    { name: "Retrieval-Augmented Generation", category: "AI & Machine Learning", iconName: "BookOpenCheck", subtitle: "Vector-Grounded Responses" },
    { name: "Prompt Engineering", category: "AI & Machine Learning", iconName: "Wand2", subtitle: "Structured Model Control" },
    { name: "Sentiment Analysis", category: "AI & Machine Learning", iconName: "HeartPulse", subtitle: "Emotion & Tone Detection" },
    { name: "AI Agents", category: "AI & Machine Learning", iconName: "Workflow", subtitle: "Autonomous Tool Workflows" },

    // Frameworks and Libraries
    { name: "Flask", category: "Frameworks & Libraries", iconName: "FlaskConical", subtitle: "Python Web & ML APIs" },
    { name: "FastAPI", category: "Frameworks & Libraries", iconName: "Zap", subtitle: "Typed Async APIs" },
    { name: "Scikit-learn", category: "Frameworks & Libraries", iconName: "BarChart3", subtitle: "Classical ML Pipelines" },
    { name: "Hugging Face", category: "Frameworks & Libraries", iconName: "Boxes", subtitle: "Transformers & Models" },

    // Databases
    { name: "SQL", category: "Databases", iconName: "Database", subtitle: "Relational Querying" },
    { name: "MongoDB", category: "Databases", iconName: "Leaf", subtitle: "Document Storage" },
    { name: "Firebase", category: "Databases", iconName: "Flame", subtitle: "Auth & Cloud Services" },
    { name: "Firestore", category: "Databases", iconName: "HardDrive", subtitle: "Realtime NoSQL" },
    { name: "SQLite", category: "Databases", iconName: "Table", subtitle: "Embedded Persistence" },

    // Tools and Platforms
    { name: "Git", category: "Tools & Platforms", iconName: "GitBranch", subtitle: "Source History" },
    { name: "GitHub", category: "Tools & Platforms", iconName: "Github", subtitle: "Collaboration & Repos" },
    { name: "Postman", category: "Tools & Platforms", iconName: "Send", subtitle: "API Verification" },
    { name: "Vercel", category: "Tools & Platforms", iconName: "Triangle", subtitle: "Edge Deployment" },
    { name: "IBM Cloud", category: "Tools & Platforms", iconName: "Cloud", subtitle: "WatsonX & WML" },
    { name: "ServiceNow", category: "Tools & Platforms", iconName: "Settings2", subtitle: "ITSM & App Studio" },
  ],

  projects: [
    {
      id: "phishsense-x",
      slug: "phishsense-x",
      number: "PROJECT 01",
      title: "PhishSense-X – AI-Powered Gmail Phishing Detection System",
      shortTitle: "PhishSense-X",
      tagline: "Hybrid, explainable cybersecurity defense against AI-generated & zero-day phishing.",
      description:
        "An explainable phishing detection solution designed to identify sophisticated phishing emails, including AI-generated and previously unseen threats, via a Gmail Manifest V3 Chrome Extension and hybrid AI backend.",
      problemStatement:
        "Modern phishing attacks increasingly use generative LLMs to craft fluent, personalized lures without obvious grammar errors or static blocklisted domains, causing traditional signature- and rule-only email filters to miss emerging threats.",
      solution:
        "PhishSense-X combines five complementary detection layers—local deterministic rules, lexical URL inspection, TF-IDF + Logistic Regression classification, prompt-injection-hardened LLM semantic analysis, and SPF/DKIM/DMARC header checks—into a calibrated risk scoring engine surfaced inside Gmail.",
      features: [
        "Gmail Chrome Extension built on Manifest V3 with an explainable forensic banner",
        "5-layer hybrid phishing detection pipeline with offline deterministic fallback",
        "LLM-assisted semantic social-engineering analysis with quoted evidence excerpts",
        "Lexical URL threat analysis: IP-based URLs, Punycode/IDN homoglyphs, brand spoofing, and anchor mismatches",
        "SPF, DKIM, and DMARC authentication signal verification",
        "Reproducible Scikit-learn TF-IDF + Logistic Regression statistical classifier",
        "Explainable calibrated phishing risk scoring and six-section security analytics dashboard",
        "Empirical evaluation harness across original, AI-rephrased, and unseen phishing datasets",
      ],
      techStack: [
        "Python",
        "Machine Learning",
        "TF-IDF",
        "Logistic Regression",
        "LLMs",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Express.js",
        "Chrome Extension API (MV3)",
      ],
      githubUrl: "https://github.com/geethasri22/PhishSense",
      featured: true,
      priority: "primary",
      category: "AI Security & Chrome Extension",
      imagePlaceholderLabel: "PhishSense-X Forensic Gmail Banner & 6-Section Dashboard Preview",
      architectureSteps: [
        { label: "01. Deterministic Rules", detail: "Attachment, sender & urgency heuristics (0.15)" },
        { label: "02. Lexical URL Engine", detail: "IP URLs, Punycode/IDN & anchor mismatch (0.25)" },
        { label: "03. TF-IDF + LogReg", detail: "Python Scikit-learn n-gram classifier (0.20)" },
        { label: "04. LLM Reasoning", detail: "Delimiter-isolated semantic analysis (0.30)" },
        { label: "05. Auth Metadata", detail: "SPF / DKIM / DMARC signal check (0.10)" },
      ],
      evaluationNote:
        "Benchmarked in repository across Conditions A (Original), B (AI-Rephrased), and C (Unseen Themes) with 0.0% False Positive Rate in hybrid mode.",
    },
    {
      id: "dear-diary-ai",
      slug: "dear-diary-ai",
      number: "PROJECT 02",
      title: "Dear Diary AI – AI-Powered Emotional Wellness Journal",
      shortTitle: "Dear Diary AI",
      tagline: "Reflective journaling with NLP sentiment analysis, mood analytics, and supportive guidance.",
      description:
        "An AI-powered journaling application designed to help users express their thoughts, understand emotional patterns over time, and track their moods in a private, calm workspace.",
      problemStatement:
        "People often struggle to maintain consistent reflective journaling or notice recurring emotional triggers across weeks of unstructured personal notes.",
      solution:
        "Built a Next.js and Firebase web application combining secure user authentication and Firestore persistence with Hugging Face NLP sentiment analysis, interactive mood visualizations, daily streak tracking, and crisis keyword awareness.",
      features: [
        "Secure Firebase authentication and personal journal history in Firestore",
        "NLP-based sentiment analysis using Hugging Face models",
        "Interactive mood analytics and trend charts via Recharts",
        "Daily streak tracking and emotion-aware insights",
        "Adaptive light and dark mode experience",
        "Crisis keyword detection paired with supportive resource suggestions",
      ],
      techStack: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Firebase",
        "Firestore",
        "Hugging Face",
        "NLP",
        "Recharts",
      ],
      githubUrl: "https://github.com/geethasri22/Dear_Diary_AI",
      liveDemoUrl: "https://dear-diary-ai-lime.vercel.app",
      featured: true,
      priority: "featured",
      category: "Generative AI & Wellness",
      imagePlaceholderLabel: "Dear Diary AI Mood Analytics & Journal Interface Preview",
      architectureSteps: [
        { label: "Auth & Vault", detail: "Firebase Auth + Firestore encrypted user scope" },
        { label: "NLP Pipeline", detail: "Hugging Face sentiment & emotion classification" },
        { label: "Safety Guard", detail: "Crisis keyword screening & support prompts" },
        { label: "Insights UI", detail: "Recharts mood history & streak analytics" },
      ],
    },
    {
      id: "mento",
      slug: "mento",
      number: "PROJECT 03",
      title: "MENTO – Bilingual AI Educational Chatbot",
      shortTitle: "MENTO",
      tagline: "English & Telugu academic assistant empowering government-school students.",
      description:
        "An AI-powered educational chatbot designed to improve learning accessibility for government-school students with bilingual English and Telugu support across core school subjects.",
      problemStatement:
        "Government-school students often lack immediate, personalized doubt resolution outside classroom hours, especially when explanations are only available in English or require uninterrupted high-bandwidth connectivity.",
      solution:
        "As Team Lead, I guided the architecture and development of MENTO—combining a student-friendly frontend with Hugging Face Transformers, REST APIs, bilingual English/Telugu interaction, and offline Q&A support.",
      features: [
        "Bilingual English and Telugu conversational interaction",
        "Subject-based question answering across Maths, Science, English, Social Studies, and General Knowledge",
        "Offline question-and-answer support for low-connectivity environments",
        "AI-generated curriculum-aligned explanations",
        "Student and teacher authentication flows with accessible UI",
      ],
      techStack: [
        "React.js",
        "Next.js",
        "JavaScript",
        "Hugging Face Transformers",
        "NLP",
        "Firebase",
        "REST APIs",
      ],
      githubUrl: "https://github.com/geethasri22/mento_AI",
      roleBadge: "Team Lead",
      featured: true,
      priority: "featured",
      category: "EdTech & Bilingual NLP",
      imagePlaceholderLabel: "MENTO Bilingual English & Telugu Learning Chat Preview",
      architectureSteps: [
        { label: "Student UI", detail: "Accessible English / Telugu subject selector" },
        { label: "Auth & Context", detail: "Student/Teacher session & subject context" },
        { label: "NLP Engine", detail: "Hugging Face Transformers & offline Q&A fallback" },
        { label: "REST API", detail: "Subject-routed response generation & history" },
      ],
    },
    {
      id: "healthai",
      slug: "healthai",
      number: "PROJECT 04",
      title: "HealthAI – AI-Powered Healthcare Assistant",
      shortTitle: "HealthAI",
      tagline: "Conversational healthcare guidance powered by IBM WatsonX Granite models.",
      description:
        "A conversational AI healthcare assistant built during the SmartBridge × IBM internship to provide general health guidance, answer basic health-related questions, and maintain interaction history.",
      problemStatement:
        "Users seeking quick general wellness guidance or basic symptom information often face fragmented, hard-to-navigate web pages without conversational context.",
      solution:
        "Integrated IBM Watson Machine Learning and Granite foundation models (granite-13b-chat-v2) inside a Streamlit application backed by SQLite to store user profiles, interaction history, and health metric charts.",
      features: [
        "Conversational healthcare interface built with Streamlit",
        "IBM Granite / Watson Machine Learning integration on IBM Cloud",
        "General health guidance and basic symptom-oriented Q&A",
        "Patient profile and interaction history persisted in SQLite",
        "Basic health metric visualization and data management",
      ],
      techStack: [
        "Python",
        "Streamlit",
        "IBM Granite",
        "IBM Watson Machine Learning",
        "IBM Cloud",
        "SQLite",
      ],
      githubUrl: "https://github.com/geethasri22/HealthAI_project",
      featured: false,
      priority: "standard",
      category: "Generative AI & IBM Cloud",
      imagePlaceholderLabel: "HealthAI Streamlit & IBM WatsonX Preview",
      architectureSteps: [
        { label: "Streamlit UI", detail: "Health profile, chat & metric visualizations" },
        { label: "WatsonX WML", detail: "IBM Granite (granite-13b-chat-v2) inference" },
        { label: "SQLite Store", detail: "Local patient history & session records" },
      ],
    },
    {
      id: "credit-card-approval",
      slug: "credit-card-approval",
      number: "PROJECT 05",
      title: "Credit Card Approval Prediction Using Machine Learning",
      shortTitle: "Credit Card Approval ML",
      tagline: "Multi-model applicant credit risk classification served via Flask & IBM WML.",
      description:
        "A machine learning application designed to assess credit card approval likelihood from structured applicant attributes, comparing multiple classical classifiers.",
      problemStatement:
        "Manual credit card application screening is time-consuming and inconsistent when evaluating dozens of financial and demographic features.",
      solution:
        "Built an end-to-end preprocessing, feature analysis, and model evaluation pipeline comparing Logistic Regression, Random Forest, Decision Tree, and XGBoost, deployed through a Flask web interface with IBM Watson Machine Learning pipeline integration.",
      features: [
        "Data cleaning, preprocessing, and feature engineering",
        "Comparative evaluation of Logistic Regression, Random Forest, Decision Tree, and XGBoost",
        "Interactive prediction web interface served via Flask",
        "IBM Watson Machine Learning pipeline integration",
      ],
      techStack: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "XGBoost",
        "Flask",
        "IBM Watson Machine Learning",
      ],
      githubUrl: "https://github.com/geethasri22/CreditCardApproval",
      featured: false,
      priority: "standard",
      category: "Predictive Machine Learning",
      imagePlaceholderLabel: "Credit Card Approval Prediction Flask UI Preview",
      architectureSteps: [
        { label: "Preprocessing", detail: "Encoding, scaling & feature analysis" },
        { label: "Model Suite", detail: "LogReg, Decision Tree, Random Forest, XGBoost" },
        { label: "Flask API", detail: "Real-time applicant eligibility prediction" },
      ],
    },
    {
      id: "floodresq-ai",
      slug: "floodresq-ai",
      number: "PROJECT 06",
      title: "FloodResQ-AI – AI-Based Flood Prediction and Emergency Resource Coordination",
      shortTitle: "FloodResQ-AI",
      tagline: "Combining ML flood-risk prediction with emergency relief and resource matching.",
      description:
        "A team-based project designed to pair machine learning flood-risk prediction with structured emergency assistance requests and relief resource coordination.",
      problemStatement:
        "During flood emergencies, early risk awareness and rapid coordination between affected citizens, NGOs, shelters, and medical resources are often disconnected.",
      solution:
        "Developed a collaborative prototype combining classification models (Decision Tree, Random Forest, KNN, and Logistic Regression) for flood risk assessment with workflows for emergency assistance requests and NGO/service discovery.",
      features: [
        "Flood-risk prediction using Decision Tree, Random Forest, KNN, and Logistic Regression",
        "Emergency assistance request submission and resource matching concept",
        "NGO and organization coordination for food and medicine assistance",
        "Hospital, ambulance, shelter, and pharmacy discovery workflows",
        "Resource availability and verification workflow design",
      ],
      techStack: [
        "Python",
        "Scikit-learn",
        "Decision Tree",
        "Random Forest",
        "KNN",
        "Logistic Regression",
      ],
      featured: false,
      priority: "standard",
      category: "AI for Disaster Response",
      imagePlaceholderLabel: "FloodResQ-AI Prediction & Relief Coordination Preview",
      architectureSteps: [
        { label: "Risk Models", detail: "Decision Tree, RF, KNN & Logistic Regression" },
        { label: "Request Flow", detail: "Emergency assistance intake & matching" },
        { label: "Relief Map", detail: "NGO, shelter, hospital & resource coordination" },
      ],
    },
    {
      id: "servicenow-student-helpdesk",
      slug: "servicenow-student-helpdesk",
      number: "PROJECT 07",
      title: "Student Helpdesk Portal – ServiceNow Application",
      shortTitle: "Student Helpdesk Portal",
      tagline: "Campus complaint intake, automated routing, SLAs, and knowledge self-service.",
      description:
        "A ServiceNow-based student complaint management application designed to organize campus issues, automate assignment routing, and track service-level accountability.",
      problemStatement:
        "Campus complaints spanning hostels, Wi-Fi, libraries, examinations, and fees often lack structured categorization, clear ownership, and measurable resolution timelines.",
      solution:
        "Built a custom ServiceNow Studio application with category-driven assignment groups, ticket lifecycle rules, SLA tracking, Knowledge Base integration, and operational reports.",
      features: [
        "Structured student complaint submission portal",
        "Category-based automated routing: Wi-Fi, Library, Hostel, Examination, and Fee complaints",
        "End-to-end ticket lifecycle and assignment group management",
        "SLA configuration, Knowledge Base articles, and operational dashboards",
      ],
      techStack: [
        "ServiceNow",
        "ServiceNow Studio",
        "Incident / Task Management",
        "SLA Management",
        "Reports & Dashboards",
        "Knowledge Management",
      ],
      featured: false,
      priority: "standard",
      category: "ServiceNow Enterprise App",
      imagePlaceholderLabel: "ServiceNow Student Helpdesk Portal & SLA Dashboard Preview",
      architectureSteps: [
        { label: "Complaint Portal", detail: "Categorized student issue intake" },
        { label: "Auto-Assignment", detail: "Wi-Fi, Library, Hostel, Exam & Fee groups" },
        { label: "SLA & Reports", detail: "Lifecycle tracking, KB & analytics" },
      ],
    },
    {
      id: "servicenow-incident-lifecycle",
      slug: "servicenow-incident-lifecycle",
      number: "PROJECT 08",
      title: "ServiceNow Incident Lifecycle Automation",
      shortTitle: "Incident Lifecycle Automation",
      tagline: "End-to-end ITSM workflow with Level 2 escalation, Emergency Change, and SLA validation.",
      description:
        "An enterprise IT Service Management workflow project implemented on a ServiceNow Developer Instance, automating incident resolution from intake to SLA verification around a corporate VPN outage scenario.",
      problemStatement:
        "Ad-hoc incident reporting via informal channels causes delayed triage, broken escalations, missed SLAs, and poor traceability between incidents and emergency infrastructure changes.",
      solution:
        "Configured a complete ServiceNow ITSM lifecycle covering Service/Offering mapping, Impact/Urgency priority matrices, Network Support assignment, Level 2 escalation, Emergency Change coordination, parent-child incidents, Knowledge Creation, and validated 30-minute response / 4-hour resolution SLAs.",
      features: [
        "IT Incident Management Service & Standard IT Support offering configuration",
        "Automated classification, Impact × Urgency priority calculation, and assignment routing",
        "Level 2 escalation and Work Notes investigation tracking",
        "Emergency Change Request coordination and Parent–Child incident linking",
        "Knowledge Base article integration, publishing, and reuse",
        "End-to-end testing of custom 30-minute response and 4-hour resolution Task SLAs",
      ],
      techStack: [
        "ServiceNow",
        "Incident Management",
        "Change Management",
        "Service Level Management (SLAs)",
        "Knowledge Management",
        "ITSM Workflows",
      ],
      githubUrl: "https://github.com/geethasri22/Incident_Lifecycle_Automation_ServiceNow",
      featured: false,
      priority: "standard",
      category: "ServiceNow ITSM",
      imagePlaceholderLabel: "ServiceNow Incident Lifecycle & SLA Validation Preview",
      architectureSteps: [
        { label: "Intake & Priority", detail: "Classification, Impact/Urgency & Network Support" },
        { label: "L2 & Change", detail: "Escalation, Emergency Change & Child Incident" },
        { label: "KB & SLA Audit", detail: "30m Response & 4h Resolution SLA verification" },
      ],
    },
  ],

  experiences: [
    {
      id: "nullclass",
      role: "Data Science Intern",
      organization: "NullClass",
      projectTitle: "Dynamic Knowledge Expansion System for Chatbot Using Vector Database",
      type: "Internship · Data Science & RAG",
      summary:
        "Built a dynamic knowledge expansion pipeline enabling a conversational chatbot to continuously ingest fresh documents and answer queries using up-to-date vector embeddings.",
      highlights: [
        "Engineered automated knowledge source ingestion and text preprocessing pipelines",
        "Implemented semantic text chunking and dense embedding generation",
        "Designed vector database upsert workflows and scheduled knowledge refreshes",
        "Integrated retrieval pipelines directly with the chatbot query engine",
      ],
      technologies: [
        "Python",
        "Vector Databases",
        "Embeddings",
        "Text Chunking",
        "RAG",
        "Chatbot Integration",
      ],
    },
    {
      id: "smartbridge-ibm",
      role: "Generative AI Intern",
      organization: "SmartBridge × IBM",
      duration: "3 Months",
      projectTitle: "HealthAI — Conversational Healthcare Assistant",
      type: "Internship · Generative AI & Cloud",
      summary:
        "Completed an intensive 3-month internship mastering Generative AI foundations, prompt engineering, and cloud-hosted LLM application development on IBM Cloud.",
      highlights: [
        "Applied Generative AI concepts and structured prompt engineering techniques",
        "Worked with IBM Cloud and IBM Watson Machine Learning Granite models",
        "Developed and delivered the HealthAI conversational assistant with SQLite persistence",
      ],
      technologies: [
        "IBM Cloud",
        "IBM WatsonX / Granite",
        "Prompt Engineering",
        "Python",
        "Streamlit",
        "SQLite",
      ],
    },
    {
      id: "1m1b-ibm",
      role: "AI for Sustainability Virtual Intern",
      organization: "1M1B Foundation × IBM SkillsBuild (Supported by AICTE)",
      duration: "1 Month",
      type: "Virtual Internship · Responsible AI",
      summary:
        "Completed a virtual internship focused on applying Responsible AI, summarization, and Retrieval-Augmented Generation to UN Sustainable Development Goals.",
      highlights: [
        "Explored Responsible AI principles and ethical deployment practices",
        "Implemented text summarization and Retrieval-Augmented Generation workflows",
        "Experimented with IBM Granite models aligned to AI for Sustainable Development Goals",
      ],
      technologies: [
        "Artificial Intelligence",
        "Responsible AI",
        "Text Summarization",
        "RAG",
        "IBM Granite",
        "IBM SkillsBuild",
      ],
    },
  ],

  education: {
    institution: "Seshadri Rao Gudlavalleru Engineering College",
    degree: "Bachelor of Technology (B.Tech) – Computer Science and Engineering",
    specialization: "Artificial Intelligence and Machine Learning",
    duration: "2023 – 2027",
    cgpa: "8.69 / 10",
    percentage: "86.90%",
    semesterNote: "Up to 6th Semester",
    location: "Gudlavalleru, Andhra Pradesh, India",
  },

  certifications: [
    {
      id: "servicenow-cad",
      name: "ServiceNow Certified Application Developer (CAD)",
      issuer: "ServiceNow",
      category: "ServiceNow",
      badgeNote: "Professional Credential",
    },
    {
      id: "servicenow-csa",
      name: "ServiceNow Certified System Administrator (CSA)",
      issuer: "ServiceNow",
      category: "ServiceNow",
      badgeNote: "Professional Credential",
    },
    {
      id: "nptel-iot",
      name: "Introduction to Internet of Things",
      issuer: "NPTEL",
      category: "Security & Systems",
      badgeNote: "Elite + Top 5% · 88%",
    },
    {
      id: "genai-ibm-cloud",
      name: "Generative AI with IBM Cloud",
      issuer: "SmartBridge × IBM",
      category: "AI & Cloud",
    },
    {
      id: "ai-sustainability",
      name: "AI for Sustainability",
      issuer: "IBM SkillsBuild × 1M1B Foundation",
      category: "AI & Cloud",
    },
    {
      id: "kaggle-agents",
      name: "5-Day AI Agents Intensive",
      issuer: "Google / Kaggle",
      year: "2025",
      category: "AI & Cloud",
    },
    {
      id: "mongodb-nodejs",
      name: "MongoDB with Node.js",
      issuer: "MongoDB University",
      category: "Development",
    },
    {
      id: "nptel-privacy",
      name: "Privacy and Security in Online Social Media",
      issuer: "NPTEL Swayam",
      category: "Security & Systems",
    },
    {
      id: "azure-az900",
      name: "Microsoft Azure Fundamentals (AZ-900 Learning Badges)",
      issuer: "Microsoft",
      category: "AI & Cloud",
    },
    {
      id: "quantum-fundamentals",
      name: "Quantum Fundamentals Program",
      issuer: "Quantum Learning Program",
      year: "2025–2026",
      category: "AI & Cloud",
    },
    {
      id: "ey-microsoft-ai",
      name: "EY–Microsoft AI Skills Passport",
      issuer: "EY × Microsoft",
      category: "AI & Cloud",
    },
    {
      id: "cybersecurity-workshop",
      name: "Cybersecurity Workshop",
      issuer: "Technical Workshop Certification",
      category: "Security & Systems",
    },
  ],

  achievements: [
    {
      id: "anveshana-2k26",
      title: "Anveshana2K26 National Hackathon",
      context: "National-Level Innovation Hackathon",
      roleOrPlacement: "Team Lead – Team Healing Bytes",
      description:
        "Led a four-member team in designing and building an AI-powered emotional wellness application under competitive hackathon constraints.",
      category: "Hackathon",
    },
    {
      id: "deepfakes-poster",
      title: "Deepfakes Poster Presentation",
      context: "Technical Poster Competition",
      roleOrPlacement: "2nd Place",
      description:
        "Secured second place presenting technical mechanisms, societal risks, and detection strategies surrounding synthetic media and deepfakes.",
      category: "Technical Presentation",
    },
    {
      id: "ai-healthcare-poster",
      title: "AI in Healthcare – From Cure to Prevention",
      context: "Technical Poster Competition",
      roleOrPlacement: "Prize Winner",
      description:
        "Awarded a prize for presenting how artificial intelligence shifts healthcare workflows from reactive treatment toward proactive prevention.",
      category: "Technical Presentation",
    },
    {
      id: "women-empowerment-essay",
      title: "Women Empowerment Essay Writing",
      context: "Academic Essay Competition",
      roleOrPlacement: "2nd Place",
      description:
        "Secured second place for clear analytical writing and persuasive articulation on women empowerment and technology-enabled opportunity.",
      category: "Communication",
    },
  ],
};
