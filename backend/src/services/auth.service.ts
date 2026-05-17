import jwt, { type Secret, type SignOptions } from "jsonwebtoken";

import { env } from "../config/env";
import { UserModel, type IUser } from "../models/user.model";
import { AppError } from "../utils/apiError";

type AuthPayload = {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: IUser["role"];
    createdAt: Date;
    updatedAt: Date;
  };
};

const buildAuthResponse = (user: IUser): AuthPayload => ({
  token: jwt.sign({ sub: user.id, role: user.role }, env.JWT_SECRET as Secret, {
    expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"]
  }),
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
  }
});

export const registerUser = async (payload: { name: string; email: string; password: string }) => {
  const existingUser = await UserModel.findOne({ email: payload.email.toLowerCase() });

  if (existingUser) {
    throw new AppError("An account with this email already exists", 409);
  }

  const user = await UserModel.create({
    ...payload,
    email: payload.email.toLowerCase(),
    role: "sales"
  });

  return buildAuthResponse(user);
};

export const loginUser = async (payload: { email: string; password: string }) => {
  const user = await UserModel.findOne({ email: payload.email.toLowerCase() }).select("+password");

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const passwordMatches = await user.comparePassword(payload.password);

  if (!passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }

  return buildAuthResponse(user);
};
