"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePostSchema = exports.createPostSchema = void 0;
const zod_1 = require("zod");
exports.createPostSchema = zod_1.z.object({
    content: zod_1.z.string().trim().min(1).max(5000),
    mediaUrl: zod_1.z.string().url().optional(),
});
exports.updatePostSchema = zod_1.z
    .object({
    content: zod_1.z.string().trim().min(1).max(5000).optional(),
    mediaUrl: zod_1.z.string().url().nullable().optional(),
})
    .refine((data) => data.content !== undefined || data.mediaUrl !== undefined, {
    message: "At least one field is required",
});
//# sourceMappingURL=postSchemas.js.map