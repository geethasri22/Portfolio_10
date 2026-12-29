export type SkillCategory =
  | "Programming"
  | "Web Development"
  | "AI & Machine Learning"
  | "Frameworks & Libraries"
  | "Databases"
  | "Tools & Platforms";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  iconName: string;
  subtitle: string;
}

export interface ProjectArchitectureStep {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  problemStatement: string;
  solution: string;
  features: string[];
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  roleBadge?: string;
  featured: boolean;
  priority?: "primary" | "featured" | "standard";
  category: string;
  imagePlaceholderLabel: string;
  imageSrc?: string;
  architectureSteps: ProjectArchitectureStep[];
  evaluationNote?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration?: string;
  projectTitle?: string;
  type: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  specialization: string;
  duration: string;
  cgpa: string;
  percentage: string;
  semesterNote: string;
  location: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year?: string;
  category: "ServiceNow" | "AI & Cloud" | "Security & Systems" | "Development";
  badgeNote?: string;
  verificationUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  roleOrPlacement: string;
  description: string;
  category: "Hackathon" | "Technical Presentation" | "Communication";
}

export interface StatHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface PortfolioData {
  identity: {
    fullName: string;
    professionalName: string;
    initials: string;
    headline: string;
    heroGreeting: string;
    heroTagline: string;
    heroDescription: string;
    rotatingRoles: string[];
    openToOpportunities: boolean;
    opportunityStatusText: string;
    location: string;
    portraitPlaceholderNote: string;
    portraitImagePath?: string;
    resumePath: string;
    resumeFileName: string;
  };
  contact: {
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    leetcode: string;
    heading: string;
    description: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    careerInterests: string[];
    stats: StatHighlight[];
  };
  skills: SkillItem[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  education: EducationItem;
  certifications: CertificationItem[];
  achievements: AchievementItem[];
}
