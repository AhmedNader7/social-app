"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reactionService = exports.ReactionService = void 0;
const mongoose_1 = require("mongoose");
const CommentRepository_1 = require("../repositories/CommentRepository");
const PostRepository_1 = require("../repositories/PostRepository");
const ReactionRepository_1 = require("../repositories/ReactionRepository");
const AppError_1 = require("../utils/AppError");
class ReactionService {
    reactionRepository;
    postRepository;
    commentRepository;
    constructor(reactionRepository = new ReactionRepository_1.ReactionRepository(), postRepository = new PostRepository_1.PostRepository(), commentRepository = new CommentRepository_1.CommentRepository()) {
        this.reactionRepository = reactionRepository;
        this.postRepository = postRepository;
        this.commentRepository = commentRepository;
    }
    ensureObjectId(value, label) {
        if (!mongoose_1.Types.ObjectId.isValid(value)) {
            throw new AppError_1.AppError(`Invalid ${label}`, 400, "INVALID_ID");
        }
        return new mongoose_1.Types.ObjectId(value);
    }
    async ensureTargetExists(targetId, targetType) {
        if (targetType === "Post") {
            const post = await this.postRepository.findById(targetId.toString());
            if (!post) {
                throw new AppError_1.AppError("Post not found", 404, "POST_NOT_FOUND");
            }
            return;
        }
        const comment = await this.commentRepository.findById(targetId.toString());
        if (!comment) {
            throw new AppError_1.AppError("Comment not found", 404, "COMMENT_NOT_FOUND");
        }
    }
    async addReaction(userId, targetId, targetType, type) {
        const targetObjectId = this.ensureObjectId(targetId, `${targetType.toLowerCase()} id`);
        const userObjectId = this.ensureObjectId(userId, "user id");
        await this.ensureTargetExists(targetObjectId, targetType);
        const existing = await this.reactionRepository.findByTargetAndUser(targetObjectId.toString(), targetType, userObjectId.toString());
        if (existing) {
            if (existing.type === type) {
                await this.reactionRepository.deleteByTargetAndUser(targetObjectId.toString(), targetType, userObjectId.toString());
                return { status: "removed" };
            }
            existing.type = type;
            await existing.save();
            return { status: "updated", reactionId: existing.id };
        }
        const reaction = await this.reactionRepository.create({
            targetId: targetObjectId,
            targetType,
            user: userObjectId,
            type,
        });
        return { status: "created", reactionId: reaction.id };
    }
}
exports.ReactionService = ReactionService;
exports.reactionService = new ReactionService();
//# sourceMappingURL=ReactionService.js.map