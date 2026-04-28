"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostModel = void 0;
const mongoose_1 = require("mongoose");
const postSchema = new mongoose_1.Schema({
    author: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    content: { type: String, required: true, trim: true },
    mediaUrl: { type: String, trim: true },
}, { timestamps: true });
exports.PostModel = (0, mongoose_1.model)("Post", postSchema);
//# sourceMappingURL=Post.js.map