import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import pdfParse from "pdf-parse";
import { ENV } from "../config/env";
import { User } from "../models/User";
import { notFound, badRequest } from "../utils/ApiError";

// Handle resume upload and extract text
export const uploadResume = async (req: Request, res: Response) => {
  if (!req.file) {
    throw badRequest("No file uploaded");
  }

  const filePath = path.join(ENV.UPLOAD_DIR, req.file.filename);

  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  const extractedText = data.text;

  const user = await User.findByIdAndUpdate(
    req.user?.id,
    {
      resumeUrl: `/uploads/${req.file.filename}`,
      // Optionally we could store extracted text in DB if desired
    },
    { new: true }
  );

  if (!user) {
    throw notFound("User not found");
  }

  return res.json({
    message: "Resume uploaded successfully",
    resumeUrl: user.resumeUrl,
    extractedText,
  });
};

