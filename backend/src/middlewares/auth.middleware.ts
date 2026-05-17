import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import { env } from "../config/env";
import { UserModel } from "../models/user.model";
import { AppError } from "../utils/apiError";

type TokenPayload = {
  sub: string;
  role: string;
};

export const requireAuth = async (request: Request, _response: Response, next: NextFunction) => {
  try {
    const authorizationHeader = request.headers.authorization;

    if (!authorizationHeader?.startsWith("Bearer ")) {
      return next(new AppError("Authentication token is required", 401));
    }

    const token = authorizationHeader.replace("Bearer ", "").trim();
    const payload = jwt.verify(token, env.JWT_SECRET) as TokenPayload;
    const user = await UserModel.findById(payload.sub);

    if (!user) {
      return next(new AppError("User associated with this token no longer exists", 401));
    }

    request.user = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    };

    next();
  } catch (error) {
    next(error);
  }
};
