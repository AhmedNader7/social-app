import { Router } from "express";
import { createPost } from "../controllers/PostController";
import { createPostSchema } from "../dtos/post/CreatePostDTO";
import { authenticate } from "../middleware/authenticate";
import { validateRequestBody } from "../middleware/validateRequest";
import { commentRouter } from "./commentRoutes";

const router = Router();

router.post(
  "/",
  authenticate,
  validateRequestBody(createPostSchema),
  createPost,
);
router.use("/:postId/comments", commentRouter);

export { router as postRouter };
