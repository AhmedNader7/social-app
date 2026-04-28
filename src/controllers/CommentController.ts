import { type NextFunction, type Request, type Response } from "express";
import { type CreateCommentDTO } from "../dtos/comment/CreateCommentDTO";
import { commentService } from "../services/CommentService";
import { AppError } from "../utils/AppError";

export const createComment = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    }

    const payload = req.body as CreateCommentDTO;
    const comment = await commentService.createComment({
      postId: req.params.postId,
      authorId: userId,
      content: payload.content,
      parentCommentId: payload.parentCommentId,
    });

    return res.status(201).json({
      id: comment.id,
      post: comment.post,
      author: comment.author,
      content: comment.content,
      parentComment: comment.parentComment,
    });
  } catch (error) {
    return next(error);
  }
};

export const getComments = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const comments = await commentService.getComments(req.params.postId);
    return res.status(200).json(comments);
  } catch (error) {
    return next(error);
  }
};

export const deleteComment = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    }

    await commentService.deleteComment(
      req.params.postId,
      req.params.commentId,
      userId,
    );

    return res.status(200).json({ message: "Comment deleted" });
  } catch (error) {
    return next(error);
  }
};
