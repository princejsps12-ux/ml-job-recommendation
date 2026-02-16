import { Router } from "express";
import { z } from "zod";
import {
  recommendFromProfile,
  recommendFromResume,
} from "../controllers/recommendationController";
import { authenticate } from "../middleware/authMiddleware";
import { validateBody } from "../middleware/validationMiddleware";

const router = Router();

const resumeSchema = z.object({
  resumeText: z.string().min(10),
});

router.get("/profile", authenticate(), recommendFromProfile);
router.post("/resume", authenticate(), validateBody(resumeSchema), recommendFromResume);

export default router;

