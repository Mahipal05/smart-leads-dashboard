import { z } from "zod";

export const leadFormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Enter a valid email address"),
  status: z.enum(["new", "contacted", "qualified", "lost"]),
  source: z.enum(["website", "instagram", "referral"])
});
