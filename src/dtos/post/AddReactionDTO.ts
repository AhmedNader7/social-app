import { z } from "zod";
import { reactionTargetTypes, reactionTypes } from "../../models/Reaction";

const objectIdRegex = /^[a-fA-F0-9]{24}$/;

export const addReactionSchema = z.object({
  targetId: z.string().regex(objectIdRegex),
  targetType: z.enum(reactionTargetTypes),
  type: z.enum(reactionTypes),
});

export type AddReactionDTO = z.infer<typeof addReactionSchema>;
