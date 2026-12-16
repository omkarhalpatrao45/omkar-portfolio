export type SkillCategory =
  | 'Programming & Query Languages'
  | 'Data Analytics & Visualization'
  | 'Frontend Development'
  | 'Backend & API Development'
  | 'Database Management'
  | 'Artificial Intelligence & Machine Learning'
  | 'Development & Testing Tools';
export type ExperienceClassification = 'Hands-on experience' | 'Academic knowledge' | 'Currently learning' | 'Experience not specified';

export interface PersonalProfile {
  fullName: string;
  displayName: string;
  location: string;
  headline: string;
  tagline: string;
  introduction: string;
  availability: string;
  githubUrl: string;
  linkedInUrl?: string;
  email?: string;
  profileImage?: string;
}

export interface ProjectImage {
  src: string;
  title: string;
  description?: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription?: string;
  category: string;
  domains: string[];
  projectContext: string;
  status: 'completed' | 'in-progress';
  period?: string;
  displayOrder: number;
  technologies: string[];
  technicalDetails?: string[];
  keyFeatures: string[];
  architecture?: string[];
  outcomes?: string[];
  limitations?: string[];
  star: ProjectStarCaseStudy;
  thumbnail?: ProjectImage;
  thumbnailImage?: ProjectImage;
  coverImage?: ProjectImage;
  screenshots: ProjectImage[];
  architectureDiagram?: ProjectImage;
  githubUrl: string;
  liveDemoUrl?: string;
  featured: boolean;
}

export interface ProjectStarCaseStudy {
  situation: string;
  task: string;
  action: string[];
  result: string[];
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  experience: ExperienceClassification;
  projectIds: string[];
  description?: string;
}

export interface ProfessionalCapability {
  id: string;
  name: string;
}

export interface EducationRecord {
  id: string;
  qualification: string;
  institution: string;
  university?: string;
  period?: string;
  completionYear?: number;
  result?: string;
  status?: string;
  coursework?: string[];
  academicAchievements?: string[];
  projects?: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  platform?: string;
  completionDate?: string;
  category: string[];
  skills: string[];
  credentialId?: string;
  credentialUrl?: string;
  issuerLogo?: string;
  issuerLogoAlt?: string;
  linkedInCredentialUrl?: string;
  certificatePdf?: string;
  certificateImage?: string;
  badgeImage?: string;
  completionStatus: 'completed' | 'in-progress' | 'unconfirmed';
  featured: boolean;
  /** @deprecated Use certificateImage. Retained for existing records during migration. */
  image?: string;
  imageAlt?: string;
  /** @deprecated Use certificatePdf. Retained for existing records during migration. */
  pdf?: string;
  /** @deprecated Use credentialUrl. */
  verificationUrl?: string;
  kind: 'job-simulation' | 'course' | 'certification';
}

export interface Achievement {
  id: string;
  title: string;
  category: 'Sports' | 'Leadership' | 'Academic';
  description?: string;
  eventDate?: string;
  certificate?: string;
  photos: ProjectImage[];
}

export interface ContactInformation {
  email?: string;
  location: string;
  githubUrl: string;
  linkedInUrl?: string;
}

export interface SiteConfiguration {
  featuredProjectIds: string[];
}

