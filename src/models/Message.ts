import { Schema, model, Types, type HydratedDocument } from "mongoose";

export interface Message {
  chatId: Types.ObjectId;
  sender: Types.ObjectId;
  content: string;
  readBy: Types.ObjectId[];
}

export type MessageDocument = HydratedDocument<
  Message & { _id: Types.ObjectId }
>;

const messageSchema = new Schema<Message>(
  {
    chatId: {
      type: Schema.Types.ObjectId,
      ref: "Chat",
      required: true,
      index: true,
    },
    sender: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: { type: String, required: true, maxlength: 5000 },
    readBy: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true },
);

messageSchema.index({ chatId: 1, createdAt: -1 });

export const MessageModel = model<Message>("Message", messageSchema);
