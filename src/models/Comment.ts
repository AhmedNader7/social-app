import {
  Schema,
  model,
  Types,
  type HydratedDocument,
  type Query,
} from "mongoose";
import { ReactionModel } from "./Reaction";

export interface Comment {
  post: Types.ObjectId;
  author: Types.ObjectId;
  content: string;
  parentComment?: Types.ObjectId | null;
}

export type CommentDocument = HydratedDocument<Comment>;

const commentSchema = new Schema<Comment>(
  {
    post: {
      type: Schema.Types.ObjectId,
      ref: "Post",
      required: true,
      index: true,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    content: { type: String, required: true, trim: true },
    parentComment: {
      type: Schema.Types.ObjectId,
      ref: "Comment",
      default: null,
    },
  },
  { timestamps: true },
);

commentSchema.index({ post: 1, parentComment: 1 });

commentSchema.pre<Query<CommentDocument | null, CommentDocument>>(
  "findOneAndDelete",
  async function (this: Query<CommentDocument | null, CommentDocument>) {
    const doc = await this.model
      .findOne(this.getFilter())
      .select("_id")
      .lean<{ _id: Types.ObjectId }>()
      .exec();

    if (!doc?._id) {
      return;
    }

    await Promise.all([
      this.model.deleteMany({ parentComment: doc._id }).exec(),
      ReactionModel.deleteMany({
        targetId: doc._id,
        targetType: "Comment",
      }).exec(),
    ]);
  },
);

export const CommentModel = model<Comment>("Comment", commentSchema);
