import { z } from "zod";

const objectIdRegex = /^[a-fA-F0-9]{24}$/;

export const sendConnectionRequestSchema = z.object({
  receiverId: z.string().regex(objectIdRegex),
});

export type SendConnectionRequestDTO = z.infer<
  typeof sendConnectionRequestSchema
>;
