export interface Profile {
  name: string;
  professionalHeadline?: string;
  shortIntroduction?: string;
  biography?: string;
  location?: string;
  interests?: readonly string[];
}

export interface Education {
  institution?: string;
  degree?: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export type ProjectStatus = "planned" | "in-progress" | "completed" | "archived";

export interface Project {
  slug: string;
  name: string;
  shortSummary: string;
  description: string;
  status: ProjectStatus;
  role: string;
  technologies: readonly string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  featured: boolean;
  caseStudySlug?: string;
}

export type SkillCategory = "frontend" | "backend" | "language" | "database" | "tool" | "other";

export interface Skill {
  name: string;
  category: SkillCategory;
  context?: string;
}

export type ContactMethodType = "email" | "github" | "linkedin" | "website" | "other";

export interface ContactMethod {
  type: ContactMethodType;
  label: string;
  url: string;
}

export interface ContactInformation {
  methods: readonly ContactMethod[];
  availabilityMessage?: string;
}

export interface ResumeMetadata {
  documentPath?: string;
  lastUpdated?: string;
}
