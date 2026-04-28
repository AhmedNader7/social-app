import { BaseRepository } from "./BaseRepository";
import { Comment, CommentDocument, CommentModel } from "../models/Comment";

export class CommentRepository extends BaseRepository<Comment> {
  constructor() {
    super(CommentModel);
  }

  async findByPost(postId: string): Promise<CommentDocument[]> {
    return this.model
      .find({ post: postId })
      .populate("author", "username")
      .sort({ createdAt: 1 })
      .exec();
  }
}
