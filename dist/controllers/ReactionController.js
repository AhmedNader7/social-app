"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addReaction = void 0;
const ReactionService_1 = require("../services/ReactionService");
const AppError_1 = require("../utils/AppError");
const addReaction = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError_1.AppError("Authentication required", 401, "AUTH_REQUIRED");
        }
        const payload = req.body;
        const result = await ReactionService_1.reactionService.addReaction(userId, payload.targetId, payload.targetType, payload.type);
        return res.status(200).json(result);
    }
    catch (error) {
        return next(error);
    }
};
exports.addReaction = addReaction;
//# sourceMappingURL=ReactionController.js.map