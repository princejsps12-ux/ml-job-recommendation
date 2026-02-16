import { Request, Response } from "express";
import { Job } from "../models/Job";
import { getPagination } from "../utils/pagination";
import { badRequest, notFound } from "../utils/ApiError";

// Create a new job (admin only in a richer system)
export const createJob = async (req: Request, res: Response) => {
  const {
    title,
    company,
    location,
    minSalary,
    maxSalary,
    jobType,
    experienceLevel,
    requiredSkills,
    description,
  } = req.body;

  const job = await Job.create({
    title,
    company,
    location,
    minSalary,
    maxSalary,
    jobType,
    experienceLevel,
    requiredSkills,
    description,
    createdBy: req.user?.id,
  });

  return res.status(201).json(job);
};

// Get paginated jobs with filters (location, salary, skills search)
export const listJobs = async (req: Request, res: Response) => {
  const { page, limit, skip } = getPagination(req.query);
  const {
    location,
    minSalary,
    maxSalary,
    skills,
    search,
  }: {
    location?: string;
    minSalary?: string;
    maxSalary?: string;
    skills?: string;
    search?: string;
  } = req.query as any;

  const query: any = {};

  if (location) {
    query.location = new RegExp(location, "i");
  }

  if (minSalary || maxSalary) {
    query.minSalary = {};
    if (minSalary) query.minSalary.$gte = Number(minSalary);
    if (maxSalary) query.minSalary.$lte = Number(maxSalary);
  }

  if (skills) {
    const skillList = skills.split(",").map((s) => s.trim());
    query.requiredSkills = { $in: skillList };
  }

  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [{ title: regex }, { company: regex }, { description: regex }];
  }

  const [items, total] = await Promise.all([
    Job.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Job.countDocuments(query),
  ]);

  return res.json({
    items,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  });
};

export const getJobById = async (req: Request, res: Response) => {
  const job = await Job.findById(req.params.id);
  if (!job) {
    throw notFound("Job not found");
  }
  return res.json(job);
};

export const updateJob = async (req: Request, res: Response) => {
  const job = await Job.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!job) {
    throw notFound("Job not found");
  }
  return res.json(job);
};

export const deleteJob = async (req: Request, res: Response) => {
  const job = await Job.findByIdAndDelete(req.params.id);
  if (!job) {
    throw notFound("Job not found");
  }
  return res.status(204).send();
};

