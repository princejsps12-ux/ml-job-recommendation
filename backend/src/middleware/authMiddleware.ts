import { NextFunction, Response, Request } from "express";
import jwt from "jsonwebtoken";
import { ENV } from "../config/env";
import { User } from "../models/User";
import { unauthorized, forbidden } from "../utils/ApiError";

interface JwtPayload {
  id: string;
  role: "user" | "admin";
}

// Verify JWT and attach user to request
export const authenticate =
  () => async (req: Request, _res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(unauthorized("Authentication token missing"));
    }

    const token = authHeader.split(" ")[1];

    try {
      const decoded = jwt.verify(token, ENV.JWT_SECRET) as JwtPayload;
      const user = await User.findById(decoded.id);

      if (!user) {
        return next(unauthorized("User not found for this token"));
      }

      (req as any).user = { ...user.toObject(), id: user._id.toString() };
      return next();
    } catch (error) {
      return next(unauthorized("Invalid or expired token"));
    }
  };

// Restrict route access by role
export const authorize =
  (roles: ("user" | "admin")[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) {
      return next(unauthorized("Not authenticated"));
    }

    if (!roles.includes(user.role)) {
      return next(forbidden("You do not have permission to access this resource"));
    }

    return next();
  };

