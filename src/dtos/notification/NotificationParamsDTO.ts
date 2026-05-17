import { z } from "zod";

const objectIdRegex = /^[a-fA-F0-9]{24}$/;

export const notificationParamSchema = z.object({
  notificationId: z.string().regex(objectIdRegex),
});

export type NotificationParamDTO = z.infer<typeof notificationParamSchema>;
