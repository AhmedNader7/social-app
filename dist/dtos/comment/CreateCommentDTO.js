"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCommentSchema = void 0;
const zod_1 = require("zod");
const objectIdRegex = /^[a-fA-F0-9]{24}$/;
exports.createCommentSchema = zod_1.z.object({
    content: zod_1.z.string().min(1).max(2000),
    parentCommentId: zod_1.z.string().regex(objectIdRegex).optional(),
});
//# sourceMappingURL=CreateCommentDTO.js.map