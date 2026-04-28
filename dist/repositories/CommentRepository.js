"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentRepository = void 0;
const BaseRepository_1 = require("./BaseRepository");
const Comment_1 = require("../models/Comment");
class CommentRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super(Comment_1.CommentModel);
    }
    async findByPost(postId) {
        return this.model
            .find({ post: postId })
            .populate("author", "username")
            .sort({ createdAt: 1 })
            .exec();
    }
}
exports.CommentRepository = CommentRepository;
//# sourceMappingURL=CommentRepository.js.map