import { Types } from "mongoose";
import { CommentModel, type CommentDocument } from "../../models/Comment";
import { PostModel, type PostDocument } from "../../models/Post";
import { UserModel, type UserDocument } from "../../models/User";
import { AppError } from "../../utils/AppError";
import type { GraphQLContext } from "../context";

type GetCommentsArgs = { postId: string; limit?: number };

type ResolverFn<Parent, Args, Result> = (
  parent: Parent,
  args: Args,
  context: GraphQLContext,
) => Promise<Result> | Result;

const ensureObjectId = (value: string, label: string): Types.ObjectId => {
  if (!Types.ObjectId.isValid(value)) {
    throw new AppError(`Invalid ${label}`, 400, "INVALID_ID");
  }

  return new Types.ObjectId(value);
};

export const commentResolvers = {
  Query: {
    getComments: (async (_parent, args: GetCommentsArgs) => {
      const postId = ensureObjectId(args.postId, "post id");
      const limit = Math.max(1, Math.min(args.limit ?? 50, 200));

      return CommentModel.find({ post: postId })
        .sort({ createdAt: 1 })
        .limit(limit)
        .exec();
    }) as ResolverFn<unknown, GetCommentsArgs, CommentDocument[]>,
  },
  Comment: {
    post: (async (parent: CommentDocument) => {
      const postId = ensureObjectId(parent.post.toString(), "post id");
      return PostModel.findById(postId).exec();
    }) as ResolverFn<
      CommentDocument,
      Record<string, never>,
      PostDocument | null
    >,
    author: (async (parent: CommentDocument) => {
      const authorId = ensureObjectId(parent.author.toString(), "author id");
      return UserModel.findById(authorId).exec();
    }) as ResolverFn<
      CommentDocument,
      Record<string, never>,
      UserDocument | null
    >,
    parentComment: (async (parent: CommentDocument) => {
      if (!parent.parentComment) {
        return null;
      }

      const parentId = ensureObjectId(
        parent.parentComment.toString(),
        "parent comment id",
      );
      return CommentModel.findById(parentId).exec();
    }) as ResolverFn<
      CommentDocument,
      Record<string, never>,
      CommentDocument | null
    >,
  },
};
