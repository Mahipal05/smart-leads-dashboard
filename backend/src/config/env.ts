import { config } from "dotenv";
import { z } from "zod";

config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(5000),
  MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),
  JWT_SECRET: z.string().min(16, "JWT_SECRET must be at least 16 characters"),
  JWT_EXPIRES_IN: z.string().min(1).default("7d"),
  CORS_ORIGIN: z.string().default("http://localhost:5173,http://localhost:4173"),
  SEED_ADMIN_NAME: z.string().default("Admin User"),
  SEED_ADMIN_EMAIL: z.string().email().default("admin@smartleads.dev"),
  SEED_ADMIN_PASSWORD: z.string().min(8).default("Admin@123"),
  SEED_SALES_NAME: z.string().default("Sales User"),
  SEED_SALES_EMAIL: z.string().email().default("sales@smartleads.dev"),
  SEED_SALES_PASSWORD: z.string().min(8).default("Sales@123")
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  const message = parsedEnv.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join(", ");
  throw new Error(`Invalid environment configuration: ${message}`);
}

const envConfig = parsedEnv.data;

export const env = {
  ...envConfig,
  corsOrigins: envConfig.CORS_ORIGIN.split(",").map((origin) => origin.trim()).filter(Boolean)
};
