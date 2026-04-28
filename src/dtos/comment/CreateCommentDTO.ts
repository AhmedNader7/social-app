import { z } from "zod";

const objectIdRegex = /^[a-fA-F0-9]{24}$/;

export const createCommentSchema = z.object({
  content: z.string().min(1).max(2000),
  parentCommentId: z.string().regex(objectIdRegex).optional(),
});

export type CreateCommentDTO = z.infer<typeof createCommentSchema>;
