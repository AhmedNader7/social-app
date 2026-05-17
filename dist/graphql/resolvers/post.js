"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postResolvers = void 0;
const mongoose_1 = require("mongoose");
const graphql_1 = require("graphql");
const Comment_1 = require("../../models/Comment");
const Post_1 = require("../../models/Post");
const User_1 = require("../../models/User");
const requireAuth_1 = require("../utils/requireAuth");
const postSchemas_1 = require("../validation/postSchemas");
const ensureObjectId = (value, label) => {
    if (!mongoose_1.Types.ObjectId.isValid(value)) {
        throw new graphql_1.GraphQLError(`Invalid ${label}`, {
            extensions: { code: "BAD_USER_INPUT" },
        });
    }
    return new mongoose_1.Types.ObjectId(value);
};
const parseOrThrow = (schema, data) => {
    const result = schema.safeParse(data);
    if (!result.success) {
        throw new graphql_1.GraphQLError("Invalid input", {
            extensions: { code: "BAD_USER_INPUT", issues: result.error?.issues },
        });
    }
    return result.data;
};
exports.postResolvers = {
    Query: {
        getPosts: (async (_parent, args) => {
            const limit = Math.max(1, Math.min(args.limit ?? 20, 100));
            const offset = Math.max(0, args.offset ?? 0);
            return Post_1.PostModel.find()
                .sort({ createdAt: -1 })
                .skip(offset)
                .limit(limit)
                .exec();
        }),
    },
    Mutation: {
        createPost: (async (_parent, args, context) => {
            const currentUser = (0, requireAuth_1.requireAuth)(context);
            const input = parseOrThrow(postSchemas_1.createPostSchema, args.input);
            const post = await Post_1.PostModel.create({
                author: ensureObjectId(currentUser.id, "author id"),
                content: input.content,
                mediaUrl: input.mediaUrl,
            });
            const payload = {
                id: post.id,
                authorId: post.author.toString(),
                content: post.content,
                mediaUrl: post.mediaUrl,
                createdAt: post.createdAt?.toISOString() ?? new Date().toISOString(),
            };
            context.io?.emit("new_post", payload);
            return post;
        }),
        updatePost: (async (_parent, args, context) => {
            const currentUser = (0, requireAuth_1.requireAuth)(context);
            const postId = ensureObjectId(args.id, "post id");
            const input = parseOrThrow(postSchemas_1.updatePostSchema, args.input);
            const post = await Post_1.PostModel.findById(postId).exec();
            if (!post) {
                throw new graphql_1.GraphQLError("Post not found", {
                    extensions: { code: "NOT_FOUND" },
                });
            }
            if (post.author.toString() !== currentUser.id) {
                throw new graphql_1.GraphQLError("Forbidden", {
                    extensions: { code: "FORBIDDEN" },
                });
            }
            if (input.content !== undefined) {
                post.content = input.content;
            }
            if (input.mediaUrl === null) {
                post.mediaUrl = undefined;
            }
            else if (input.mediaUrl !== undefined) {
                post.mediaUrl = input.mediaUrl;
            }
            await post.save();
            return post;
        }),
        deletePost: (async (_parent, args, context) => {
            const currentUser = (0, requireAuth_1.requireAuth)(context);
            const postId = ensureObjectId(args.id, "post id");
            const post = await Post_1.PostModel.findById(postId).exec();
            if (!post) {
                throw new graphql_1.GraphQLError("Post not found", {
                    extensions: { code: "NOT_FOUND" },
                });
            }
            if (post.author.toString() !== currentUser.id) {
                throw new graphql_1.GraphQLError("Forbidden", {
                    extensions: { code: "FORBIDDEN" },
                });
            }
            await Post_1.PostModel.findByIdAndDelete(postId).exec();
            return true;
        }),
    },
    Post: {
        author: (async (parent) => {
            const authorId = ensureObjectId(parent.author.toString(), "author id");
            return User_1.UserModel.findById(authorId).exec();
        }),
        comments: (async (parent, args) => {
            const limit = Math.max(1, Math.min(args.limit ?? 20, 100));
            return Comment_1.CommentModel.find({ post: parent._id })
                .sort({ createdAt: 1 })
                .limit(limit)
                .exec();
        }),
    },
};
//# sourceMappingURL=post.js.map