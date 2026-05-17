import { Types } from "mongoose";
import { type CommentDocument } from "../models/Comment";
import { CommentRepository } from "../repositories/CommentRepository";
import { PostRepository } from "../repositories/PostRepository";
import { AppError } from "../utils/AppError";
import { notificationService } from "./NotificationService";

type CreateCommentInput = {
  postId: string;
  authorId: string;
  content: string;
  parentCommentId?: string;
};

export class CommentService {
  private readonly commentRepository: CommentRepository;
  private readonly postRepository: PostRepository;

  constructor(
    commentRepository = new CommentRepository(),
    postRepository = new PostRepository(),
  ) {
    this.commentRepository = commentRepository;
    this.postRepository = postRepository;
  }

  private ensureObjectId(value: string, label: string): Types.ObjectId {
    if (!Types.ObjectId.isValid(value)) {
      throw new AppError(`Invalid ${label}`, 400, "INVALID_ID");
    }

    return new Types.ObjectId(value);
  }

  async createComment(input: CreateCommentInput): Promise<CommentDocument> {
    const postObjectId = this.ensureObjectId(input.postId, "post id");
    const authorObjectId = this.ensureObjectId(input.authorId, "author id");

    const post = await this.postRepository.findById(postObjectId.toString());
    if (!post) {
      throw new AppError("Post not found", 404, "POST_NOT_FOUND");
    }

    let parentComment: Types.ObjectId | undefined;

    if (input.parentCommentId) {
      const parentObjectId = this.ensureObjectId(
        input.parentCommentId,
        "parent comment id",
      );
      const parent = await this.commentRepository.findById(
        parentObjectId.toString(),
      );
      if (!parent) {
        throw new AppError(
          "Parent comment not found",
          404,
          "COMMENT_NOT_FOUND",
        );
      }

      if (parent.post.toString() !== postObjectId.toString()) {
        throw new AppError(
          "Parent comment does not belong to this post",
          400,
          "PARENT_COMMENT_MISMATCH",
        );
      }

      parentComment = parentObjectId;
    }

    const comment = await this.commentRepository.create({
      post: postObjectId,
      author: authorObjectId,
      content: input.content,
      parentComment: parentComment ?? undefined,
    });

    if (post.author.toString() !== authorObjectId.toString()) {
      await notificationService.createNotification({
        recipientId: post.author.toString(),
        senderId: authorObjectId.toString(),
        type: "COMMENT",
        entityId: comment.id,
        entityType: "Comment",
      });
    }

    return comment;
  }

  async getComments(postId: string): Promise<CommentDocument[]> {
    const postObjectId = this.ensureObjectId(postId, "post id");
    const post = await this.postRepository.findById(postObjectId.toString());

    if (!post) {
      throw new AppError("Post not found", 404, "POST_NOT_FOUND");
    }

    return this.commentRepository.findByPost(postObjectId.toString());
  }

  async deleteComment(
    postId: string,
    commentId: string,
    requesterId: string,
  ): Promise<void> {
    const postObjectId = this.ensureObjectId(postId, "post id");
    const commentObjectId = this.ensureObjectId(commentId, "comment id");
    const requesterObjectId = this.ensureObjectId(requesterId, "user id");

    const comment = await this.commentRepository.findById(
      commentObjectId.toString(),
    );

    if (!comment) {
      throw new AppError("Comment not found", 404, "COMMENT_NOT_FOUND");
    }

    if (comment.post.toString() !== postObjectId.toString()) {
      throw new AppError(
        "Comment does not belong to this post",
        400,
        "COMMENT_POST_MISMATCH",
      );
    }

    if (comment.author.toString() !== requesterObjectId.toString()) {
      throw new AppError("Forbidden", 403, "FORBIDDEN");
    }

    await this.commentRepository.deleteById(commentObjectId.toString());
  }
}

export const commentService = new CommentService();
