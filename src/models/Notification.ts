import { Schema, model, Types, type HydratedDocument } from "mongoose";

export const notificationTypes = [
  "LIKE",
  "COMMENT",
  "CONNECTION_REQUEST",
  "CONNECTION_ACCEPTED",
] as const;

export const notificationEntityTypes = [
  "Post",
  "Comment",
  "ConnectionRequest",
  "User",
] as const;

export type NotificationType = (typeof notificationTypes)[number];
export type NotificationEntityType = (typeof notificationEntityTypes)[number];

export interface Notification {
  recipient: Types.ObjectId;
  sender: Types.ObjectId;
  type: NotificationType;
  isRead: boolean;
  entityId?: Types.ObjectId;
  entityType?: NotificationEntityType;
}

export type NotificationDocument = HydratedDocument<Notification>;

const notificationSchema = new Schema<Notification>(
  {
    recipient: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    sender: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      required: true,
      enum: notificationTypes,
      index: true,
    },
    isRead: { type: Boolean, required: true, default: false, index: true },
    entityId: { type: Schema.Types.ObjectId, index: true },
    entityType: { type: String, enum: notificationEntityTypes },
  },
  { timestamps: true },
);

notificationSchema.index({ recipient: 1, createdAt: -1 });

export const NotificationModel = model<Notification>(
  "Notification",
  notificationSchema,
);
