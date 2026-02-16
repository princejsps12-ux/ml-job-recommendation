import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/ApiError";
import { ENV } from "../config/env";

// Centralized error handler
// Ensures consistent JSON error responses across the API
export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  let statusCode = 500;
  let message = "Internal Server Error";

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if ((err as any).name === "ValidationError") {
    statusCode = 400;
    message = (err as any).message;
  }

  if (ENV.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.error(err);
  }

  return res.status(statusCode).json({
    status: "error",
    message,
  });
};

