"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendConnectionRequestSchema = void 0;
const zod_1 = require("zod");
const objectIdRegex = /^[a-fA-F0-9]{24}$/;
exports.sendConnectionRequestSchema = zod_1.z.object({
    receiverId: zod_1.z.string().regex(objectIdRegex),
});
//# sourceMappingURL=ConnectionRequestDTO.js.map