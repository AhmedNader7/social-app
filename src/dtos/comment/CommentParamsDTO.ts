import { z } from "zod";

const objectIdRegex = /^[a-fA-F0-9]{24}$/;

export const postParamSchema = z.object({
  postId: z.string().regex(objectIdRegex),
});

export const commentParamSchema = z.object({
  postId: z.string().regex(objectIdRegex),
  commentId: z.string().regex(objectIdRegex),
});

export type PostParamDTO = z.infer<typeof postParamSchema>;
export type CommentParamDTO = z.infer<typeof commentParamSchema>;
