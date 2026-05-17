import { Types } from "mongoose";
import { GraphQLError } from "graphql";
import { CommentModel, type CommentDocument } from "../../models/Comment";
import { PostModel, type PostDocument } from "../../models/Post";
import { UserModel, type UserDocument } from "../../models/User";
import type { GraphQLContext } from "../context";
import { requireAuth } from "../utils/requireAuth";
import {
  createPostSchema,
  updatePostSchema,
  type CreatePostInput,
  type UpdatePostInput,
} from "../validation/postSchemas";
import type { NewPostEventPayload } from "../../socket";

type GetPostsArgs = { limit?: number; offset?: number };
type CreatePostArgs = { input: CreatePostInput };
type UpdatePostArgs = { id: string; input: UpdatePostInput };
type DeletePostArgs = { id: string };

type ResolverFn<Parent, Args, Result> = (
  parent: Parent,
  args: Args,
  context: GraphQLContext,
) => Promise<Result> | Result;

const ensureObjectId = (value: string, label: string): Types.ObjectId => {
  if (!Types.ObjectId.isValid(value)) {
    throw new GraphQLError(`Invalid ${label}`, {
      extensions: { code: "BAD_USER_INPUT" },
    });
  }

  return new Types.ObjectId(value);
};

const parseOrThrow = <T>(
  schema: { safeParse: (data: unknown) => any },
  data: unknown,
): T => {
  const result = schema.safeParse(data) as {
    success: boolean;
    data?: T;
    error?: { issues: unknown };
  };
  if (!result.success) {
    throw new GraphQLError("Invalid input", {
      extensions: { code: "BAD_USER_INPUT", issues: result.error?.issues },
    });
  }

  return result.data as T;
};

export const postResolvers = {
  Query: {
    getPosts: (async (_parent, args: GetPostsArgs) => {
      const limit = Math.max(1, Math.min(args.limit ?? 20, 100));
      const offset = Math.max(0, args.offset ?? 0);

      return PostModel.find()
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .exec();
    }) as ResolverFn<unknown, GetPostsArgs, PostDocument[]>,
  },
  Mutation: {
    createPost: (async (_parent, args: CreatePostArgs, context) => {
      const currentUser = requireAuth(context);
      const input = parseOrThrow<CreatePostInput>(createPostSchema, args.input);

      const post = await PostModel.create({
        author: ensureObjectId(currentUser.id, "author id"),
        content: input.content,
        mediaUrl: input.mediaUrl,
      });

      const payload: NewPostEventPayload = {
        id: post.id,
        authorId: post.author.toString(),
        content: post.content,
        mediaUrl: post.mediaUrl,
        createdAt: post.createdAt?.toISOString() ?? new Date().toISOString(),
      };

      context.io?.emit("new_post", payload);
      return post;
    }) as ResolverFn<unknown, CreatePostArgs, PostDocument>,
    updatePost: (async (_parent, args: UpdatePostArgs, context) => {
      const currentUser = requireAuth(context);
      const postId = ensureObjectId(args.id, "post id");
      const input = parseOrThrow<UpdatePostInput>(updatePostSchema, args.input);

      const post = await PostModel.findById(postId).exec();
      if (!post) {
        throw new GraphQLError("Post not found", {
          extensions: { code: "NOT_FOUND" },
        });
      }

      if (post.author.toString() !== currentUser.id) {
        throw new GraphQLError("Forbidden", {
          extensions: { code: "FORBIDDEN" },
        });
      }

      if (input.content !== undefined) {
        post.content = input.content;
      }

      if (input.mediaUrl === null) {
        post.mediaUrl = undefined;
      } else if (input.mediaUrl !== undefined) {
        post.mediaUrl = input.mediaUrl;
      }

      await post.save();
      return post;
    }) as ResolverFn<unknown, UpdatePostArgs, PostDocument>,
    deletePost: (async (_parent, args: DeletePostArgs, context) => {
      const currentUser = requireAuth(context);
      const postId = ensureObjectId(args.id, "post id");

      const post = await PostModel.findById(postId).exec();
      if (!post) {
        throw new GraphQLError("Post not found", {
          extensions: { code: "NOT_FOUND" },
        });
      }

      if (post.author.toString() !== currentUser.id) {
        throw new GraphQLError("Forbidden", {
          extensions: { code: "FORBIDDEN" },
        });
      }

      await PostModel.findByIdAndDelete(postId).exec();
      return true;
    }) as ResolverFn<unknown, DeletePostArgs, boolean>,
  },
  Post: {
    author: (async (parent: PostDocument) => {
      const authorId = ensureObjectId(parent.author.toString(), "author id");
      return UserModel.findById(authorId).exec();
    }) as ResolverFn<PostDocument, Record<string, never>, UserDocument | null>,
    comments: (async (parent: PostDocument, args: { limit?: number }) => {
      const limit = Math.max(1, Math.min(args.limit ?? 20, 100));
      return CommentModel.find({ post: parent._id })
        .sort({ createdAt: 1 })
        .limit(limit)
        .exec();
    }) as ResolverFn<PostDocument, { limit?: number }, CommentDocument[]>,
  },
};
