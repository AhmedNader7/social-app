import { BaseRepository } from "./BaseRepository";
import {
  Reaction,
  ReactionDocument,
  ReactionModel,
  ReactionTargetType,
} from "../models/Reaction";

export class ReactionRepository extends BaseRepository<Reaction> {
  constructor() {
    super(ReactionModel);
  }

  async findByTargetAndUser(
    targetId: string,
    targetType: ReactionTargetType,
    userId: string,
  ): Promise<ReactionDocument | null> {
    return this.model.findOne({ targetId, targetType, user: userId }).exec();
  }

  async deleteByTargetAndUser(
    targetId: string,
    targetType: ReactionTargetType,
    userId: string,
  ): Promise<ReactionDocument | null> {
    return this.model
      .findOneAndDelete({ targetId, targetType, user: userId })
      .exec();
  }
}
