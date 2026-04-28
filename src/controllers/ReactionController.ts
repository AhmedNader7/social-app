import { type NextFunction, type Request, type Response } from "express";
import { type AddReactionDTO } from "../dtos/post/AddReactionDTO";
import { reactionService } from "../services/ReactionService";
import { AppError } from "../utils/AppError";

export const addReaction = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    }

    const payload = req.body as AddReactionDTO;
    const result = await reactionService.addReaction(
      userId,
      payload.targetId,
      payload.targetType,
      payload.type,
    );

    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
};
