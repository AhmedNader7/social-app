"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const SALT_ROUNDS = 12;
exports.hashService = {
    async hash(value) {
        return bcrypt_1.default.hash(value, SALT_ROUNDS);
    },
    async compare(value, hashed) {
        return bcrypt_1.default.compare(value, hashed);
    },
};
//# sourceMappingURL=hashService.js.map