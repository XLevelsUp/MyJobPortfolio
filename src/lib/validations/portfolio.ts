import { z } from 'zod';

export const portfolioContentSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  headline: z.string().min(1, 'Headline is required'),
  summary: z.string().min(1, 'Summary is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  location: z.string().optional(),
  profileImageUrl: z.string().url().optional().or(z.literal('')),
  socialLinks: z.object({
    linkedin: z.string().url().optional().or(z.literal('')),
    github: z.string().url().optional().or(z.literal('')),
    twitter: z.string().url().optional().or(z.literal('')),
    website: z.string().url().optional().or(z.literal('')),
    dribbble: z.string().url().optional().or(z.literal('')),
    behance: z.string().url().optional().or(z.literal('')),
  }),
  skills: z.array(z.string()),
  workExperience: z.array(
    z.object({
      id: z.string(),
      company: z.string().min(1),
      role: z.string().min(1),
      startDate: z.string(),
      endDate: z.string().nullable(),
      description: z.string(),
      technologies: z.array(z.string()),
    })
  ),
  education: z.array(
    z.object({
      id: z.string(),
      institution: z.string().min(1),
      degree: z.string().min(1),
      field: z.string().min(1),
      startDate: z.string(),
      endDate: z.string().nullable(),
      grade: z.string().optional(),
    })
  ),
  projects: z.array(
    z.object({
      id: z.string(),
      title: z.string().min(1),
      description: z.string(),
      technologies: z.array(z.string()),
      liveUrl: z.string().url().optional().or(z.literal('')),
      repoUrl: z.string().url().optional().or(z.literal('')),
      imageUrl: z.string().url().optional().or(z.literal('')),
    })
  ),
  certifications: z.array(
    z.object({
      id: z.string(),
      name: z.string().min(1),
      issuer: z.string().min(1),
      issueDate: z.string(),
      expiryDate: z.string().optional(),
      credentialUrl: z.string().url().optional().or(z.literal('')),
    })
  ),
  languages: z.array(
    z.object({
      name: z.string().min(1),
      proficiency: z.enum(['basic', 'conversational', 'professional', 'native']),
    })
  ),
  achievements: z.array(
    z.object({
      id: z.string(),
      title: z.string().min(1),
      description: z.string(),
      date: z.string().optional(),
    })
  ),
});

export const createPortfolioSchema = z.object({
  title: z.string().min(1).max(100),
  content: z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    headline: z.string().default(''),
    summary: z.string().default(''),
    email: z.string().email(),
    phone: z.string().optional(),
    location: z.string().optional(),
    profileImageUrl: z.string().optional(),
    socialLinks: z.object({
      linkedin: z.string().optional(),
      github: z.string().optional(),
      twitter: z.string().optional(),
      website: z.string().optional(),
      dribbble: z.string().optional(),
      behance: z.string().optional(),
    }).default({}),
    skills: z.array(z.string()).default([]),
    workExperience: z.array(z.any()).default([]),
    education: z.array(z.any()).default([]),
    projects: z.array(z.any()).default([]),
    certifications: z.array(z.any()).default([]),
    languages: z.array(z.any()).default([]),
    achievements: z.array(z.any()).default([]),
  }),
});

export const updatePortfolioSchema = z.object({
  title: z.string().min(1).max(100).optional(),
  content: z.any().optional(),
}).strict();

export type PortfolioContentInput = z.infer<typeof portfolioContentSchema>;
export type CreatePortfolioInput = z.infer<typeof createPortfolioSchema>;
export type UpdatePortfolioInput = z.infer<typeof updatePortfolioSchema>;
