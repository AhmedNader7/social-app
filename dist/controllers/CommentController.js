"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteComment = exports.getComments = exports.createComment = void 0;
const CommentService_1 = require("../services/CommentService");
const AppError_1 = require("../utils/AppError");
const createComment = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError_1.AppError("Authentication required", 401, "AUTH_REQUIRED");
        }
        const payload = req.body;
        const comment = await CommentService_1.commentService.createComment({
            postId: req.params.postId,
            authorId: userId,
            content: payload.content,
            parentCommentId: payload.parentCommentId,
        });
        return res.status(201).json({
            id: comment.id,
            post: comment.post,
            author: comment.author,
            content: comment.content,
            parentComment: comment.parentComment,
        });
    }
    catch (error) {
        return next(error);
    }
};
exports.createComment = createComment;
const getComments = async (req, res, next) => {
    try {
        const comments = await CommentService_1.commentService.getComments(req.params.postId);
        return res.status(200).json(comments);
    }
    catch (error) {
        return next(error);
    }
};
exports.getComments = getComments;
const deleteComment = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError_1.AppError("Authentication required", 401, "AUTH_REQUIRED");
        }
        await CommentService_1.commentService.deleteComment(req.params.postId, req.params.commentId, userId);
        return res.status(200).json({ message: "Comment deleted" });
    }
    catch (error) {
        return next(error);
    }
};
exports.deleteComment = deleteComment;
//# sourceMappingURL=CommentController.js.map