"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyAccountSchema = void 0;
const zod_1 = require("zod");
exports.verifyAccountSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    otp: zod_1.z.string().regex(/^\d{6}$/),
});
//# sourceMappingURL=VerifyAccountDTO.js.map