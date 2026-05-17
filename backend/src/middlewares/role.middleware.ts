import type { NextFunction, Request, Response } from "express";

import type { UserRole } from "../constants/lead";
import { AppError } from "../utils/apiError";

export const authorize =
  (...allowedRoles: UserRole[]) =>
  (request: Request, _response: Response, next: NextFunction) => {
    if (!request.user) {
      return next(new AppError("Authentication is required", 401));
    }

    if (!allowedRoles.includes(request.user.role)) {
      return next(new AppError("You do not have permission to perform this action", 403));
    }

    next();
  };
