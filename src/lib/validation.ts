import { z } from "zod";

export const stressInputSchema = z.object({
  borrowerId: z.string().min(1),
  revenueShock: z.number().min(0).max(50),
  marginCompression: z.number().min(0).max(20),
  rateShock: z.number().min(0).max(1000),
});

export const acknowledgeSchema = z.object({
  note: z.string().trim().min(3).max(500),
});
