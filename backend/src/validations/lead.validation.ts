import { z } from "zod";

import {
  leadSourceValues,
  leadSortFieldValues,
  leadStatusValues,
  sortOrderValues
} from "../constants/lead";

const positiveInteger = (defaultValue: number, max?: number) =>
  z.preprocess(
    (value) => {
      if (value === undefined || value === null || value === "") {
        return defaultValue;
      }

      return Number(value);
    },
    z
      .number({ invalid_type_error: "Must be a number" })
      .int("Must be an integer")
      .min(1, "Must be at least 1")
      .max(max ?? Number.MAX_SAFE_INTEGER, `Must not exceed ${max ?? Number.MAX_SAFE_INTEGER}`)
  );

export const leadParamsSchema = z.object({
  id: z
    .string()
    .trim()
    .regex(/^[a-f\d]{24}$/i, "Enter a valid lead id")
});

export const createLeadSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Enter a valid email address"),
  status: z.enum(leadStatusValues),
  source: z.enum(leadSourceValues)
});

export const updateLeadSchema = createLeadSchema
  .partial()
  .refine((value) => Object.keys(value).length > 0, "At least one field must be provided");

export const leadQuerySchema = z.object({
  page: positiveInteger(1),
  limit: positiveInteger(10, 50),
  status: z.enum(leadStatusValues).optional(),
  source: z.enum(leadSourceValues).optional(),
  search: z.string().trim().optional(),
  sortBy: z.enum(leadSortFieldValues).default("createdAt"),
  sortOrder: z.enum(sortOrderValues).default("desc")
});
