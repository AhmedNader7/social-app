"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadSingle = void 0;
const multer_1 = __importDefault(require("multer"));
const maxSizeMb = Number(process.env.ASSET_MAX_SIZE_MB ?? "10");
const maxSizeBytes = Number.isFinite(maxSizeMb)
    ? maxSizeMb * 1024 * 1024
    : 10 * 1024 * 1024;
exports.uploadSingle = (0, multer_1.default)({
    storage: multer_1.default.memoryStorage(),
    limits: { fileSize: maxSizeBytes },
}).single("file");
//# sourceMappingURL=upload.js.map