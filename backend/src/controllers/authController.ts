import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User";
import { ENV } from "../config/env";
import { badRequest, unauthorized } from "../utils/ApiError";

const SALT_ROUNDS = 10;

const generateToken = (id: string, role: "user" | "admin") =>
  jwt.sign({ id, role }, ENV.JWT_SECRET, {
    expiresIn: ENV.JWT_EXPIRES_IN,
  });

export const register = async (req: Request, res: Response) => {
  const { name, email, password } = req.body as {
    name: string;
    email: string;
    password: string;
  };

  const existing = await User.findOne({ email });
  if (existing) {
    throw badRequest("Email already in use");
  }

  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({
    name,
    email,
    password: hashed,
  });

  const token = generateToken(user._id.toString(), user.role);

  return res.status(201).json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body as { email: string; password: string };

  const user = await User.findOne({ email });
  if (!user) {
    throw unauthorized("Invalid credentials");
  }

  // TEMPORARY DEV MODE - REMOVE BEFORE PRODUCTION
  // const match = await bcrypt.compare(password, user.password);
  // if (!match) {
  //   throw unauthorized("Invalid credentials");
  // }

  const token = generateToken(user._id.toString(), user.role);

  return res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
};

