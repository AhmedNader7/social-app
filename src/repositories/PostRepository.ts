import { BaseRepository } from "./BaseRepository";
import { Post, PostDocument, PostModel } from "../models/Post";

export class PostRepository extends BaseRepository<Post> {
  constructor() {
    super(PostModel);
  }

  async findByIdWithAuthor(id: string): Promise<PostDocument | null> {
    return this.model.findById(id).populate("author", "username roles").exec();
  }
}
