import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().trim().min(2).max(80),
  age: z.coerce.number().int().min(21).max(60),
  city: z.string().trim().min(2).max(60),
  state: z.string().trim().min(2).max(60),
  denomination: z.string().trim().min(2).max(80),
  churchInvolvement: z.string().trim().min(2).max(120),
  faithPractice: z.string().trim().min(2).max(120),
  education: z.string().trim().min(2).max(100),
  profession: z.string().trim().min(2).max(100),
  marriageTimeline: z.string().trim().min(2).max(80),
  about: z.string().trim().min(40).max(600),
  imageUrl: z.string().url(),
});

export const profileQuerySchema = z.object({
  city: z.string().trim().max(60).optional(),
  denomination: z.string().trim().max(80).optional(),
  timeline: z.string().trim().max(80).optional(),
  page: z.coerce.number().int().min(1).default(1),
});

export const interestSchema = z.object({
  profileId: z.coerce.number().int().positive(),
});
export const messageSchema = z.object({
  matchId: z.coerce.number().int().positive(),
  body: z.string().trim().min(1).max(1000),
});
export const reportSchema = z.object({
  targetType: z.enum(["profile", "message"]),
  targetId: z.coerce.number().int().positive(),
  reason: z.string().trim().min(10).max(300),
});
export const idSchema = z.coerce.number().int().positive();
