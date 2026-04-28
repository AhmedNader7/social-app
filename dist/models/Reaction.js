"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReactionModel = exports.reactionTargetTypes = exports.reactionTypes = void 0;
const mongoose_1 = require("mongoose");
exports.reactionTypes = [
    "like",
    "love",
    "haha",
    "wow",
    "sad",
    "angry",
];
exports.reactionTargetTypes = ["Post", "Comment"];
const reactionSchema = new mongoose_1.Schema({
    targetId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        index: true,
    },
    targetType: {
        type: String,
        required: true,
        enum: exports.reactionTargetTypes,
    },
    user: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    type: { type: String, required: true, enum: exports.reactionTypes },
}, { timestamps: true });
reactionSchema.index({ targetId: 1, targetType: 1, user: 1 }, { unique: true });
exports.ReactionModel = (0, mongoose_1.model)("Reaction", reactionSchema);
//# sourceMappingURL=Reaction.js.map