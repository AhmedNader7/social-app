import { Router } from "express";
import { addReaction } from "../controllers/ReactionController";
import { addReactionSchema } from "../dtos/post/AddReactionDTO";
import { authenticate } from "../middleware/authenticate";
import { validateRequestBody } from "../middleware/validateRequest";

const router = Router();

router.post(
  "/",
  authenticate,
  validateRequestBody(addReactionSchema),
  addReaction,
);

export { router as reactionRouter };
