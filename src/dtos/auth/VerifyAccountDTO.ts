import { z } from "zod";

export const verifyAccountSchema = z.object({
  email: z.string().email(),
  otp: z.string().regex(/^\d{6}$/),
});

export type VerifyAccountDTO = z.infer<typeof verifyAccountSchema>;
