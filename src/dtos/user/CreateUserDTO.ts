import { z } from "zod";

export const createUserSchema = z.object({
  username: z.string().min(3).max(50),
  email: z.string().email(),
  password: z.string().min(8),
  roles: z.array(z.string().min(1)).optional(),
});

export type CreateUserDTO = z.infer<typeof createUserSchema>;
