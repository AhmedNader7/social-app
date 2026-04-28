"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentModel = void 0;
const mongoose_1 = require("mongoose");
const Reaction_1 = require("./Reaction");
const commentSchema = new mongoose_1.Schema({
    post: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Post",
        required: true,
        index: true,
    },
    author: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    content: { type: String, required: true, trim: true },
    parentComment: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Comment",
        default: null,
    },
}, { timestamps: true });
commentSchema.index({ post: 1, parentComment: 1 });
commentSchema.pre("findOneAndDelete", async function () {
    const doc = await this.model
        .findOne(this.getFilter())
        .select("_id")
        .lean()
        .exec();
    if (!doc?._id) {
        return;
    }
    await Promise.all([
        this.model.deleteMany({ parentComment: doc._id }).exec(),
        Reaction_1.ReactionModel.deleteMany({
            targetId: doc._id,
            targetType: "Comment",
        }).exec(),
    ]);
});
exports.CommentModel = (0, mongoose_1.model)("Comment", commentSchema);
//# sourceMappingURL=Comment.js.map