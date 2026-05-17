import type { Request, Response } from "express";

import { loginUser, registerUser } from "../services/auth.service";
import { sendSuccess } from "../utils/apiResponse";
import { AppError } from "../utils/apiError";

export const register = async (request: Request, response: Response) => {
  const result = await registerUser(request.body);

  sendSuccess(response, {
    statusCode: 201,
    message: "Account created successfully",
    data: result
  });
};

export const login = async (request: Request, response: Response) => {
  const result = await loginUser(request.body);

  sendSuccess(response, {
    message: "Login successful",
    data: result
  });
};

export const getCurrentUser = async (request: Request, response: Response) => {
  if (!request.user) {
    throw new AppError("Authentication is required", 401);
  }

  sendSuccess(response, {
    message: "Current user fetched successfully",
    data: request.user
  });
};
