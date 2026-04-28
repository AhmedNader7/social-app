"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postService = exports.PostService = void 0;
const mongoose_1 = require("mongoose");
const PostRepository_1 = require("../repositories/PostRepository");
const AppError_1 = require("../utils/AppError");
class PostService {
    postRepository;
    constructor(postRepository = new PostRepository_1.PostRepository()) {
        this.postRepository = postRepository;
    }
    ensureObjectId(value, label) {
        if (!mongoose_1.Types.ObjectId.isValid(value)) {
            throw new AppError_1.AppError(`Invalid ${label}`, 400, "INVALID_ID");
        }
        return new mongoose_1.Types.ObjectId(value);
    }
    async createPost(authorId, content, mediaUrl) {
        const author = this.ensureObjectId(authorId, "author id");
        return this.postRepository.create({ author, content, mediaUrl });
    }
}
exports.PostService = PostService;
exports.postService = new PostService();
//# sourceMappingURL=PostService.js.map