"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentService = exports.CommentService = void 0;
const mongoose_1 = require("mongoose");
const CommentRepository_1 = require("../repositories/CommentRepository");
const PostRepository_1 = require("../repositories/PostRepository");
const AppError_1 = require("../utils/AppError");
class CommentService {
    commentRepository;
    postRepository;
    constructor(commentRepository = new CommentRepository_1.CommentRepository(), postRepository = new PostRepository_1.PostRepository()) {
        this.commentRepository = commentRepository;
        this.postRepository = postRepository;
    }
    ensureObjectId(value, label) {
        if (!mongoose_1.Types.ObjectId.isValid(value)) {
            throw new AppError_1.AppError(`Invalid ${label}`, 400, "INVALID_ID");
        }
        return new mongoose_1.Types.ObjectId(value);
    }
    async createComment(input) {
        const postObjectId = this.ensureObjectId(input.postId, "post id");
        const authorObjectId = this.ensureObjectId(input.authorId, "author id");
        const post = await this.postRepository.findById(postObjectId.toString());
        if (!post) {
            throw new AppError_1.AppError("Post not found", 404, "POST_NOT_FOUND");
        }
        let parentComment;
        if (input.parentCommentId) {
            const parentObjectId = this.ensureObjectId(input.parentCommentId, "parent comment id");
            const parent = await this.commentRepository.findById(parentObjectId.toString());
            if (!parent) {
                throw new AppError_1.AppError("Parent comment not found", 404, "COMMENT_NOT_FOUND");
            }
            if (parent.post.toString() !== postObjectId.toString()) {
                throw new AppError_1.AppError("Parent comment does not belong to this post", 400, "PARENT_COMMENT_MISMATCH");
            }
            parentComment = parentObjectId;
        }
        return this.commentRepository.create({
            post: postObjectId,
            author: authorObjectId,
            content: input.content,
            parentComment: parentComment ?? undefined,
        });
    }
    async getComments(postId) {
        const postObjectId = this.ensureObjectId(postId, "post id");
        const post = await this.postRepository.findById(postObjectId.toString());
        if (!post) {
            throw new AppError_1.AppError("Post not found", 404, "POST_NOT_FOUND");
        }
        return this.commentRepository.findByPost(postObjectId.toString());
    }
    async deleteComment(postId, commentId, requesterId) {
        const postObjectId = this.ensureObjectId(postId, "post id");
        const commentObjectId = this.ensureObjectId(commentId, "comment id");
        const requesterObjectId = this.ensureObjectId(requesterId, "user id");
        const comment = await this.commentRepository.findById(commentObjectId.toString());
        if (!comment) {
            throw new AppError_1.AppError("Comment not found", 404, "COMMENT_NOT_FOUND");
        }
        if (comment.post.toString() !== postObjectId.toString()) {
            throw new AppError_1.AppError("Comment does not belong to this post", 400, "COMMENT_POST_MISMATCH");
        }
        if (comment.author.toString() !== requesterObjectId.toString()) {
            throw new AppError_1.AppError("Forbidden", 403, "FORBIDDEN");
        }
        await this.commentRepository.deleteById(commentObjectId.toString());
    }
}
exports.CommentService = CommentService;
exports.commentService = new CommentService();
//# sourceMappingURL=CommentService.js.map