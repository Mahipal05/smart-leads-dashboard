import type { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";
import { ZodError } from "zod";

import { env } from "../config/env";
import { AppError } from "../utils/apiError";

export const errorHandler = (
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction
) => {
  if (error instanceof ZodError) {
    return response.status(400).json({
      success: false,
      message: "Validation failed",
      errors: error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message
      }))
    });
  }

  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      success: false,
      message: error.message,
      errors: error.details ?? null
    });
  }

  if (error instanceof mongoose.Error.CastError) {
    return response.status(400).json({
      success: false,
      message: "Invalid resource identifier"
    });
  }

  if (error instanceof mongoose.Error.ValidationError) {
    return response.status(400).json({
      success: false,
      message: "Database validation failed",
      errors: Object.values(error.errors).map((issue) => ({
        field: issue.path,
        message: issue.message
      }))
    });
  }

  if (error && typeof error === "object" && "code" in error && error.code === 11000) {
    return response.status(409).json({
      success: false,
      message: "A record with this value already exists"
    });
  }

  if (error instanceof TokenExpiredError || error instanceof JsonWebTokenError) {
    return response.status(401).json({
      success: false,
      message: "Authentication token is invalid or expired"
    });
  }

  const message = error instanceof Error ? error.message : "Something went wrong";

  if (env.NODE_ENV !== "test") {
    console.error(error);
  }

  return response.status(500).json({
    success: false,
    message,
    ...(env.NODE_ENV === "development" && error instanceof Error ? { stack: error.stack } : {})
  });
};
