"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentResolvers = void 0;
const mongoose_1 = require("mongoose");
const Comment_1 = require("../../models/Comment");
const Post_1 = require("../../models/Post");
const User_1 = require("../../models/User");
const AppError_1 = require("../../utils/AppError");
const ensureObjectId = (value, label) => {
    if (!mongoose_1.Types.ObjectId.isValid(value)) {
        throw new AppError_1.AppError(`Invalid ${label}`, 400, "INVALID_ID");
    }
    return new mongoose_1.Types.ObjectId(value);
};
exports.commentResolvers = {
    Query: {
        getComments: (async (_parent, args) => {
            const postId = ensureObjectId(args.postId, "post id");
            const limit = Math.max(1, Math.min(args.limit ?? 50, 200));
            return Comment_1.CommentModel.find({ post: postId })
                .sort({ createdAt: 1 })
                .limit(limit)
                .exec();
        }),
    },
    Comment: {
        post: (async (parent) => {
            const postId = ensureObjectId(parent.post.toString(), "post id");
            return Post_1.PostModel.findById(postId).exec();
        }),
        author: (async (parent) => {
            const authorId = ensureObjectId(parent.author.toString(), "author id");
            return User_1.UserModel.findById(authorId).exec();
        }),
        parentComment: (async (parent) => {
            if (!parent.parentComment) {
                return null;
            }
            const parentId = ensureObjectId(parent.parentComment.toString(), "parent comment id");
            return Comment_1.CommentModel.findById(parentId).exec();
        }),
    },
};
//# sourceMappingURL=comment.js.map