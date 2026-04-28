import { z } from "zod";

export const resetPasswordSchema = z.object({
  email: z.string().email(),
  otp: z.string().regex(/^\d{6}$/),
  password: z.string().min(8),
});

export type ResetPasswordDTO = z.infer<typeof resetPasswordSchema>;
