"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeConnectionParamSchema = exports.requestParamSchema = void 0;
const zod_1 = require("zod");
const objectIdRegex = /^[a-fA-F0-9]{24}$/;
exports.requestParamSchema = zod_1.z.object({
    requestId: zod_1.z.string().regex(objectIdRegex),
});
exports.removeConnectionParamSchema = zod_1.z.object({
    friendId: zod_1.z.string().regex(objectIdRegex),
});
//# sourceMappingURL=ConnectionParamsDTO.js.map