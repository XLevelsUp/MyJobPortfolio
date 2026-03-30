export type TemplateId = 'classic' | 'pro' | 'modern' | 'cool';

export type PortfolioStatus = 'draft' | 'published';

export interface SocialLinks {
  linkedin?: string;
  github?: string;
  twitter?: string;
  website?: string;
  dribbble?: string;
  behance?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  startDate: string;       // ISO date string
  endDate: string | null;  // null = present
  description: string;
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string | null;
  grade?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
  imageUrl?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialUrl?: string;
}

export interface Language {
  name: string;
  proficiency: 'basic' | 'conversational' | 'professional' | 'native';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date?: string;
}

export interface PortfolioContent {
  // Personal
  firstName: string;
  lastName: string;
  headline: string;
  summary: string;
  email: string;
  phone?: string;
  location?: string;
  profileImageUrl?: string;

  // Links
  socialLinks: SocialLinks;

  // Sections
  skills: string[];
  workExperience: WorkExperience[];
  education: Education[];
  projects: Project[];
  certifications: Certification[];
  languages: Language[];
  achievements: Achievement[];
}

export interface Portfolio {
  id: string;
  userId: string;
  title: string;
  slug: string;
  status: PortfolioStatus;
  templateId: TemplateId;
  colorPalette: string;
  content: PortfolioContent;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}
