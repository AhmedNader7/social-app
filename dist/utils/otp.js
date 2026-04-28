"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateOtp = void 0;
const generateOtp = () => {
    const otp = Math.floor(100000 + Math.random() * 900000);
    return String(otp);
};
exports.generateOtp = generateOtp;
//# sourceMappingURL=otp.js.map