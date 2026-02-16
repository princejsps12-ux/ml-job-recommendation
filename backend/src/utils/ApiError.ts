export class ApiError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(statusCode: number, message: string, isOperational = true, stack = "") {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export const notFound = (message = "Resource not found"): ApiError =>
  new ApiError(404, message);

export const unauthorized = (message = "Unauthorized"): ApiError =>
  new ApiError(401, message);

export const forbidden = (message = "Forbidden"): ApiError =>
  new ApiError(403, message);

export const badRequest = (message = "Bad request"): ApiError =>
  new ApiError(400, message);

