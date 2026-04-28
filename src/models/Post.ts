import { Schema, model, Types, type HydratedDocument } from "mongoose";

export interface Post {
  author: Types.ObjectId;
  content: string;
  mediaUrl?: string;
}

export type PostDocument = HydratedDocument<Post>;

const postSchema = new Schema<Post>(
  {
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    content: { type: String, required: true, trim: true },
    mediaUrl: { type: String, trim: true },
  },
  { timestamps: true },
);

export const PostModel = model<Post>("Post", postSchema);
