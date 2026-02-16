import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { ENV } from "../config/env";
import { authenticate } from "../middleware/authMiddleware";
import { uploadResume } from "../controllers/resumeController";

// Ensure upload directory exists at startup
if (!fs.existsSync(ENV.UPLOAD_DIR)) {
  fs.mkdirSync(ENV.UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, ENV.UPLOAD_DIR);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter: multer.Options["fileFilter"] = (_req, file, cb) => {
  if (file.mimetype !== "application/pdf") {
    cb(new Error("Only PDF files are allowed"));
  } else {
    cb(null, true);
  }
};

const upload = multer({ storage, fileFilter });

const router = Router();

router.post(
  "/resume",
  authenticate(),
  upload.single("resume"),
  uploadResume
);

export default router;

