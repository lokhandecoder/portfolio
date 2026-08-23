export interface SocialLink {
  platform: string;
  url: string;
  label: string;
  iconName: 'github' | 'linkedin' | 'twitter' | 'mail' | 'globe' | 'external' | 'whatsapp';
}

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    level: string; // e.g. "Advanced", "Expert", "Proficient"
    years: number;
    highlight?: boolean;
    icon?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  liveUrl: string;
  repoUrl?: string;
  isGitHubPages?: boolean;
  category: 'Full Stack' | 'Frontend' | 'Backend / Microservices' | 'Client Work';
  featured?: boolean;
  tags: string[];
  metrics?: string;
  status?: 'Live' | 'Featured' | 'Production';
  year?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export interface StatItem {
  value: string;
  label: string;
  description: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    title: string;
    badge: string;
    yearsOfExperience: string;
    bio: string;
    shortBio: string;
    location: string;
    availableForHire: boolean;
    contactEmail: string;
    whatsappNumber?: string;
    whatsappUrl?: string;
    resumeUrl?: string;
    avatarUrl?: string;
  };
  stats: StatItem[];
  socialLinks: SocialLink[];
  skills: SkillCategory[];
  services: ServiceItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
}
