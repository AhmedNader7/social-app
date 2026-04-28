import { Types } from "mongoose";
import { type ReactionTargetType, type ReactionType } from "../models/Reaction";
import { CommentRepository } from "../repositories/CommentRepository";
import { PostRepository } from "../repositories/PostRepository";
import { ReactionRepository } from "../repositories/ReactionRepository";
import { AppError } from "../utils/AppError";

type ReactionResult = {
  status: "created" | "updated" | "removed";
  reactionId?: string;
};

export class ReactionService {
  private readonly reactionRepository: ReactionRepository;
  private readonly postRepository: PostRepository;
  private readonly commentRepository: CommentRepository;

  constructor(
    reactionRepository = new ReactionRepository(),
    postRepository = new PostRepository(),
    commentRepository = new CommentRepository(),
  ) {
    this.reactionRepository = reactionRepository;
    this.postRepository = postRepository;
    this.commentRepository = commentRepository;
  }

  private ensureObjectId(value: string, label: string): Types.ObjectId {
    if (!Types.ObjectId.isValid(value)) {
      throw new AppError(`Invalid ${label}`, 400, "INVALID_ID");
    }

    return new Types.ObjectId(value);
  }

  private async ensureTargetExists(
    targetId: Types.ObjectId,
    targetType: ReactionTargetType,
  ): Promise<void> {
    if (targetType === "Post") {
      const post = await this.postRepository.findById(targetId.toString());
      if (!post) {
        throw new AppError("Post not found", 404, "POST_NOT_FOUND");
      }
      return;
    }

    const comment = await this.commentRepository.findById(targetId.toString());
    if (!comment) {
      throw new AppError("Comment not found", 404, "COMMENT_NOT_FOUND");
    }
  }

  async addReaction(
    userId: string,
    targetId: string,
    targetType: ReactionTargetType,
    type: ReactionType,
  ): Promise<ReactionResult> {
    const targetObjectId = this.ensureObjectId(
      targetId,
      `${targetType.toLowerCase()} id`,
    );
    const userObjectId = this.ensureObjectId(userId, "user id");

    await this.ensureTargetExists(targetObjectId, targetType);

    const existing = await this.reactionRepository.findByTargetAndUser(
      targetObjectId.toString(),
      targetType,
      userObjectId.toString(),
    );

    if (existing) {
      if (existing.type === type) {
        await this.reactionRepository.deleteByTargetAndUser(
          targetObjectId.toString(),
          targetType,
          userObjectId.toString(),
        );
        return { status: "removed" };
      }

      existing.type = type;
      await existing.save();
      return { status: "updated", reactionId: existing.id };
    }

    const reaction = await this.reactionRepository.create({
      targetId: targetObjectId,
      targetType,
      user: userObjectId,
      type,
    });

    return { status: "created", reactionId: reaction.id };
  }
}

export const reactionService = new ReactionService();
