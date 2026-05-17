import { z } from "zod";

export const createPostSchema = z.object({
  content: z.string().trim().min(1).max(5000),
  mediaUrl: z.string().url().optional(),
});

export const updatePostSchema = z
  .object({
    content: z.string().trim().min(1).max(5000).optional(),
    mediaUrl: z.string().url().nullable().optional(),
  })
  .refine((data) => data.content !== undefined || data.mediaUrl !== undefined, {
    message: "At least one field is required",
  });

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
