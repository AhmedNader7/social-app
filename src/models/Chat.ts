import { Schema, model, Types, type HydratedDocument } from "mongoose";

export interface Chat {
  participants: Types.ObjectId[];
  lastMessage?: Types.ObjectId;
  lastMessageAt?: Date;
}

export type ChatDocument = HydratedDocument<Chat & { _id: Types.ObjectId }>;

const chatSchema = new Schema<Chat>(
  {
    participants: {
      type: [{ type: Schema.Types.ObjectId, ref: "User" }],
      validate: {
        validator: (v: Types.ObjectId[]) => v.length === 2,
        message: "A chat must have exactly 2 participants",
      },
      required: true,
    },
    lastMessage: { type: Schema.Types.ObjectId, ref: "Message" },
    lastMessageAt: { type: Date },
  },
  { timestamps: true },
);

chatSchema.index({ participants: 1 });
chatSchema.index({ lastMessageAt: -1 });

export const ChatModel = model<Chat>("Chat", chatSchema);
