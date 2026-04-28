import { z } from "zod";

export const resendOtpSchema = z.object({
  email: z.string().email(),
});

export type ResendOtpDTO = z.infer<typeof resendOtpSchema>;
