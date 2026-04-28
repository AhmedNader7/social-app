import { type NextFunction, type Request, type Response } from "express";
import { type CreatePostDTO } from "../dtos/post/CreatePostDTO";
import { postService } from "../services/PostService";
import { AppError } from "../utils/AppError";

export const createPost = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    }

    const payload = req.body as CreatePostDTO;
    const post = await postService.createPost(
      userId,
      payload.content,
      payload.mediaUrl,
    );

    return res.status(201).json({
      id: post.id,
      author: post.author,
      content: post.content,
      mediaUrl: post.mediaUrl,
    });
  } catch (error) {
    return next(error);
  }
};
