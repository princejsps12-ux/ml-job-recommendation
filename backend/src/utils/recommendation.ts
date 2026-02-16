import { IJob } from "../models/Job";
import { IUser } from "../models/User";

export interface JobWithScore extends IJob {
  matchScore: number;
  skillMatchPercentage: number;
}

// Compute Jaccard similarity between two skill sets
const skillMatch = (userSkills: string[], jobSkills: string[]): number => {
  if (!userSkills.length || !jobSkills.length) return 0;
  const userSet = new Set(userSkills.map((s) => s.toLowerCase()));
  const jobSet = new Set(jobSkills.map((s) => s.toLowerCase()));

  const intersection = [...userSet].filter((s) => jobSet.has(s)).length;
  const union = new Set([...userSet, ...jobSet]).size;

  return union === 0 ? 0 : intersection / union;
};

// Simple experience match: 1 if within +-2 years, else scaled down
const experienceMatch = (
  userExp: number | undefined,
  jobLevel: IJob["experienceLevel"]
): number => {
  if (!userExp && userExp !== 0) return 0;

  const targetExp =
    jobLevel === "junior" ? 1 : jobLevel === "mid" ? 3 : 5; // rough mapping
  const diff = Math.abs(userExp - targetExp);
  if (diff <= 1) return 1;
  if (diff <= 3) return 0.7;
  if (diff <= 5) return 0.4;
  return 0.2;
};

// Location match: exact match = 1, partial substring = 0.5, else 0
const locationMatch = (
  userLocation: string | undefined,
  jobLocation: string
): number => {
  if (!userLocation) return 0;
  const u = userLocation.toLowerCase();
  const j = jobLocation.toLowerCase();
  if (u === j) return 1;
  if (j.includes(u) || u.includes(j)) return 0.5;
  return 0;
};

// Combine into a single score between 0 and 1
export const computeJobMatchScore = (user: IUser, job: IJob): JobWithScore => {
  const skillScore = skillMatch(user.skills || [], job.requiredSkills || []);
  const experienceScore = experienceMatch(user.experienceYears, job.experienceLevel);
  const locationScore = locationMatch(user.preferredLocation, job.location);

  // Weighted combination - skills most important
  const matchScore = skillScore * 0.6 + experienceScore * 0.25 + locationScore * 0.15;

  return Object.assign(job, {
    matchScore,
    skillMatchPercentage: Math.round(skillScore * 100),
  });
};

// Rank and return top jobs for a user
export const rankJobsForUser = (user: IUser, jobs: IJob[], limit = 20) => {
  const scored = jobs.map((job) => computeJobMatchScore(user, job));
  return scored.sort((a, b) => b.matchScore - a.matchScore).slice(0, limit);
};

