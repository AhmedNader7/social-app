"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const AppError_1 = require("../utils/AppError");
const authenticate = (req, _res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return next(new AppError_1.AppError("Authentication required", 401, "AUTH_REQUIRED"));
    }
    const token = authHeader.slice("Bearer ".length);
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
        return next(new AppError_1.AppError("JWT_SECRET is not set", 500, "MISSING_JWT_SECRET"));
    }
    try {
        const payload = jsonwebtoken_1.default.verify(token, jwtSecret);
        const userId = typeof payload.sub === "string" ? payload.sub : undefined;
        const username = typeof payload.username === "string" ? payload.username : undefined;
        const roles = Array.isArray(payload.roles) ? payload.roles : undefined;
        if (!userId || !username || !roles) {
            throw new AppError_1.AppError("Invalid token", 401, "INVALID_TOKEN");
        }
        req.user = { id: userId, username, roles };
        return next();
    }
    catch (_error) {
        return next(new AppError_1.AppError("Invalid or expired token", 401, "INVALID_TOKEN"));
    }
};
exports.authenticate = authenticate;
//# sourceMappingURL=authenticate.js.map