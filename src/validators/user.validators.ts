import { z } from "zod";
import { Role, UserStatus } from "../../generated/prisma/enums";

export const createUserSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2),
    email: z.email(),
    password: z.string().min(6),
    role: z.enum(Role),
    status: z.enum(UserStatus).optional(),
  }),
});

export const getUsersQuerySchema = z.object({
  query: z.object({
    page: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().max(100).optional(),
    role: z.enum(Role).optional(),
    status: z.enum(UserStatus).optional(),
    search: z.string().trim().min(1).optional(),
  }),
});

export const userIdParamSchema = z.object({
  params: z.object({
    id: z.uuid(),
  }),
});

export const updateUserSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).optional(),
    role: z.enum(Role).optional(),
    status: z.enum(UserStatus).optional(),
  }),
});
