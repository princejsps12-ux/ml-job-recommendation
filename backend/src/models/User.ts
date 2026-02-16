import mongoose, { Document, Schema } from "mongoose";

export type UserRole = "user" | "admin";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  skills: string[];
  experienceYears?: number;
  preferredLocation?: string;
  expectedSalary?: number;
  jobTypePreference?: "remote" | "onsite" | "hybrid";
  resumeUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    skills: { type: [String], default: [] },
    experienceYears: { type: Number },
    preferredLocation: { type: String },
    expectedSalary: { type: Number },
    jobTypePreference: {
      type: String,
      enum: ["remote", "onsite", "hybrid"],
    },
    resumeUrl: { type: String },
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.model<IUser>("User", userSchema);

