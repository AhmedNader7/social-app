"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resendOtpSchema = void 0;
const zod_1 = require("zod");
exports.resendOtpSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
});
//# sourceMappingURL=ResendOtpDTO.js.map