import { Router } from "express";
import {
  createComment,
  deleteComment,
  getComments,
} from "../controllers/CommentController";
import {
  commentParamSchema,
  postParamSchema,
} from "../dtos/comment/CommentParamsDTO";
import { createCommentSchema } from "../dtos/comment/CreateCommentDTO";
import { authenticate } from "../middleware/authenticate";
import {
  validateRequestBody,
  validateRequestParams,
} from "../middleware/validateRequest";

const router = Router({ mergeParams: true });

router.post(
  "/",
  authenticate,
  validateRequestParams(postParamSchema),
  validateRequestBody(createCommentSchema),
  createComment,
);
router.get("/", validateRequestParams(postParamSchema), getComments);
router.delete(
  "/:commentId",
  authenticate,
  validateRequestParams(commentParamSchema),
  deleteComment,
);

export { router as commentRouter };
