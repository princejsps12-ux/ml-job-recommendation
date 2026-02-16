import { Request, Response } from "express";
import axios from "axios";
import { Job } from "../models/Job";
import { User } from "../models/User";
import { rankJobsForUser } from "../utils/recommendation";
import { badRequest, notFound } from "../utils/ApiError";

// Basic Node-based recommendation that uses profile fields (skills, experience, location)
export const recommendFromProfile = async (req: Request, res: Response) => {
  const user = await User.findById(req.user?.id);
  if (!user) {
    throw notFound("User not found");
  }

  const jobs = await Job.find({});
  const ranked = rankJobsForUser(user, jobs);
  return res.json(ranked);
};

// ML-based recommendation using Python service with TF-IDF + cosine similarity
// Expects resumeText and optional filters
export const recommendFromResume = async (req: Request, res: Response) => {
  const { resumeText } = req.body as { resumeText?: string };

  if (!resumeText) {
    throw badRequest("resumeText is required");
  }

  const jobs = await Job.find({});

  // Prepare payload for Python service
  const payload = {
    resume_text: resumeText,
    jobs: jobs.map((j) => ({
      id: j._id.toString(),
      title: j.title,
      company: j.company,
      description: j.description,
      required_skills: j.requiredSkills,
    })),
  };

  // Python service default URL; configurable via env if desired
  const pythonUrl = process.env.PYTHON_ML_URL || "http://localhost:8000/recommend";

  const response = await axios.post(pythonUrl, payload);

  // Response expected as list of { id, score } sorted by score desc
  const scores: { id: string; score: number }[] = response.data.recommendations;
  const scoreMap = new Map(scores.map((s) => [s.id, s.score]));

  const rankedJobs = jobs
    .filter((j) => scoreMap.has(j._id.toString()))
    .map((j) => ({
      ...j.toObject(),
      mlScore: scoreMap.get(j._id.toString()) ?? 0,
    }))
    .sort((a, b) => (b.mlScore || 0) - (a.mlScore || 0));

  return res.json(rankedJobs);
};

