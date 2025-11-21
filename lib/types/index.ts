import { User, Profile, Job, JobMatch, Application } from "@prisma/client";

export type { User, Profile, Job, JobMatch, Application };

export interface UserWithProfile extends User {
  profile: Profile | null;
}

export interface JobWithMatches extends Job {
  jobMatches: JobMatch[];
}

export interface ApplicationWithJob extends Application {
  job: Job;
}

export interface ProfilePreferences {
  jobTypes?: string[];
  locations?: string[];
  salaryMin?: number;
  salaryMax?: number;
  remote?: boolean;
  hybrid?: boolean;
  onsite?: boolean;
  legalStatus?: string;
}

export interface JobFilters {
  query?: string;
  location?: string;
  salaryMin?: number;
  salaryMax?: number;
  company?: string;
  legalStatus?: string;
  sortBy?: "recent" | "salary" | "match";
}

export interface MatchResult {
  jobId: string;
  score: number;
  reasoning: string;
  matchedSkills: string[];
}

export interface ScraperResult {
  jobs: Omit<Job, "id" | "createdAt" | "updatedAt">[];
  source: string;
  scrapedAt: Date;
}

export type ApplicationStatus =
  | "pending"
  | "applied"
  | "rejected"
  | "interview"
  | "offer";

export interface DashboardStats {
  totalApplications: number;
  pendingApplications: number;
  interviews: number;
  offers: number;
  averageMatchScore: number;
  recentActivity: {
    date: Date;
    type: "application" | "match" | "interview";
    description: string;
  }[];
}

export interface OnboardingData {
  name: string;
  email: string;
  resumeText: string;
  skills: string[];
  domains: string[];
  preferences: ProfilePreferences;
}
