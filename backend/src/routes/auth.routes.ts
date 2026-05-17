import { Router } from "express";

import { getCurrentUser, login, register } from "../controllers/auth.controller";
import { requireAuth } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import { loginSchema, registerSchema } from "../validations/auth.validation";
import { catchAsync } from "../utils/catchAsync";

export const authRouter = Router();

authRouter.post("/register", validate(registerSchema), catchAsync(register));
authRouter.post("/login", validate(loginSchema), catchAsync(login));
authRouter.get("/me", requireAuth, catchAsync(getCurrentUser));
