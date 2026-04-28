import { z } from "zod";

export const createPostSchema = z.object({
  content: z.string().min(1).max(2000),
  mediaUrl: z.string().url().optional(),
});

export type CreatePostDTO = z.infer<typeof createPostSchema>;
