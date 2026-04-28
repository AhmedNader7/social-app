"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentParamSchema = exports.postParamSchema = void 0;
const zod_1 = require("zod");
const objectIdRegex = /^[a-fA-F0-9]{24}$/;
exports.postParamSchema = zod_1.z.object({
    postId: zod_1.z.string().regex(objectIdRegex),
});
exports.commentParamSchema = zod_1.z.object({
    postId: zod_1.z.string().regex(objectIdRegex),
    commentId: zod_1.z.string().regex(objectIdRegex),
});
//# sourceMappingURL=CommentParamsDTO.js.map