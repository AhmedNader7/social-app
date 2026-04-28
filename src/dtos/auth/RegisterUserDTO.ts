import { z } from "zod";

export const registerUserSchema = z.object({
  username: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
});

export type RegisterUserDTO = z.infer<typeof registerUserSchema>;
