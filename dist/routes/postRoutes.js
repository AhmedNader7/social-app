"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postRouter = void 0;
const express_1 = require("express");
const PostController_1 = require("../controllers/PostController");
const CreatePostDTO_1 = require("../dtos/post/CreatePostDTO");
const authenticate_1 = require("../middleware/authenticate");
const validateRequest_1 = require("../middleware/validateRequest");
const commentRoutes_1 = require("./commentRoutes");
const router = (0, express_1.Router)();
exports.postRouter = router;
router.post("/", authenticate_1.authenticate, (0, validateRequest_1.validateRequestBody)(CreatePostDTO_1.createPostSchema), PostController_1.createPost);
router.use("/:postId/comments", commentRoutes_1.commentRouter);
//# sourceMappingURL=postRoutes.js.map