import { Router } from "express";
import { z } from "zod";
import {
  createJob,
  listJobs,
  getJobById,
  updateJob,
  deleteJob,
} from "../controllers/jobController";
import { authenticate } from "../middleware/authMiddleware";
import { validateBody, validateQuery } from "../middleware/validationMiddleware";

const router = Router();

const jobBodySchema = z.object({
  title: z.string().min(2),
  company: z.string().min(1),
  location: z.string().min(1),
  minSalary: z.number().optional(),
  maxSalary: z.number().optional(),
  jobType: z.enum(["remote", "onsite", "hybrid"]),
  experienceLevel: z.enum(["junior", "mid", "senior"]),
  requiredSkills: z.array(z.string()).default([]),
  description: z.string().min(10),
});

const listQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  location: z.string().optional(),
  minSalary: z.string().optional(),
  maxSalary: z.string().optional(),
  skills: z.string().optional(),
  search: z.string().optional(),
});

router.get("/", validateQuery(listQuerySchema), listJobs);
router.get("/:id", getJobById);

// Protected create/update/delete
router.post("/", authenticate(), validateBody(jobBodySchema), createJob);
router.put("/:id", authenticate(), validateBody(jobBodySchema.partial()), updateJob);
router.delete("/:id", authenticate(), deleteJob);

export default router;

