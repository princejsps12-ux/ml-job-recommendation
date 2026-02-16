import mongoose, { Document, Schema } from "mongoose";

export type JobType = "remote" | "onsite" | "hybrid";

export interface IJob extends Document {
  title: string;
  company: string;
  location: string;
  minSalary?: number;
  maxSalary?: number;
  jobType: JobType;
  experienceLevel: "junior" | "mid" | "senior";
  requiredSkills: string[];
  description: string;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const jobSchema = new Schema<IJob>(
  {
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, required: true },
    minSalary: { type: Number },
    maxSalary: { type: Number },
    jobType: {
      type: String,
      enum: ["remote", "onsite", "hybrid"],
      required: true,
    },
    experienceLevel: {
      type: String,
      enum: ["junior", "mid", "senior"],
      required: true,
    },
    requiredSkills: { type: [String], default: [] },
    description: { type: String, required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const Job = mongoose.model<IJob>("Job", jobSchema);

