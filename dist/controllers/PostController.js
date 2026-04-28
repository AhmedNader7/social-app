"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPost = void 0;
const PostService_1 = require("../services/PostService");
const AppError_1 = require("../utils/AppError");
const createPost = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError_1.AppError("Authentication required", 401, "AUTH_REQUIRED");
        }
        const payload = req.body;
        const post = await PostService_1.postService.createPost(userId, payload.content, payload.mediaUrl);
        return res.status(201).json({
            id: post.id,
            author: post.author,
            content: post.content,
            mediaUrl: post.mediaUrl,
        });
    }
    catch (error) {
        return next(error);
    }
};
exports.createPost = createPost;
//# sourceMappingURL=PostController.js.map