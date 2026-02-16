import { IUser } from "../models/User";

declare global {
  namespace Express {
    // Augment Express Request with authenticated user
    interface Request {
      user?: IUser & { id: string };
    }
  }
}

export {};

