"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReactionRepository = void 0;
const BaseRepository_1 = require("./BaseRepository");
const Reaction_1 = require("../models/Reaction");
class ReactionRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super(Reaction_1.ReactionModel);
    }
    async findByTargetAndUser(targetId, targetType, userId) {
        return this.model.findOne({ targetId, targetType, user: userId }).exec();
    }
    async deleteByTargetAndUser(targetId, targetType, userId) {
        return this.model
            .findOneAndDelete({ targetId, targetType, user: userId })
            .exec();
    }
}
exports.ReactionRepository = ReactionRepository;
//# sourceMappingURL=ReactionRepository.js.map