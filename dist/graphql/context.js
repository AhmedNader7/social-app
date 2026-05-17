"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildContext = void 0;
const graphql_1 = require("graphql");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const getBearerToken = (req) => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
        return null;
    }
    return header.slice("Bearer ".length);
};
const buildContext = (req, io) => {
    const token = getBearerToken(req);
    if (!token) {
        return { io };
    }
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
        throw new graphql_1.GraphQLError("JWT_SECRET is not set", {
            extensions: { code: "INTERNAL_SERVER_ERROR" },
        });
    }
    try {
        const payload = jsonwebtoken_1.default.verify(token, jwtSecret);
        const userId = typeof payload.sub === "string" ? payload.sub : undefined;
        const username = typeof payload.username === "string" ? payload.username : undefined;
        const roles = Array.isArray(payload.roles) ? payload.roles : undefined;
        if (!userId) {
            return { io };
        }
        return { currentUser: { id: userId, username, roles }, io };
    }
    catch (_error) {
        throw new graphql_1.GraphQLError("Invalid or expired token", {
            extensions: { code: "UNAUTHENTICATED" },
        });
    }
};
exports.buildContext = buildContext;
//# sourceMappingURL=context.js.map