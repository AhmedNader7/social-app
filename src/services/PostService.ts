import { Types } from "mongoose";
import { PostRepository } from "../repositories/PostRepository";
import { AppError } from "../utils/AppError";

export class PostService {
  private readonly postRepository: PostRepository;

  constructor(postRepository = new PostRepository()) {
    this.postRepository = postRepository;
  }

  private ensureObjectId(value: string, label: string): Types.ObjectId {
    if (!Types.ObjectId.isValid(value)) {
      throw new AppError(`Invalid ${label}`, 400, "INVALID_ID");
    }

    return new Types.ObjectId(value);
  }

  async createPost(authorId: string, content: string, mediaUrl?: string) {
    const author = this.ensureObjectId(authorId, "author id");
    return this.postRepository.create({ author, content, mediaUrl });
  }
}

export const postService = new PostService();
