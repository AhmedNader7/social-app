import { z } from "zod";

const objectIdRegex = /^[a-fA-F0-9]{24}$/;

export const requestParamSchema = z.object({
  requestId: z.string().regex(objectIdRegex),
});

export const removeConnectionParamSchema = z.object({
  friendId: z.string().regex(objectIdRegex),
});

export type RequestParamDTO = z.infer<typeof requestParamSchema>;
export type RemoveConnectionParamDTO = z.infer<
  typeof removeConnectionParamSchema
>;
