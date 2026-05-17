"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createHttpServer = exports.getSocketServer = exports.emitToUser = exports.initSocketServer = void 0;
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const AppError_1 = require("./utils/AppError");
let io = null;
const userRoom = (userId) => `user:${userId}`;
const getTokenFromSocket = (socket) => {
    const authToken = socket.handshake.auth?.token;
    if (typeof authToken === "string") {
        return authToken;
    }
    const queryToken = socket.handshake.query?.token;
    if (typeof queryToken === "string") {
        return queryToken;
    }
    return null;
};
const verifySocketToken = (token) => {
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
        throw new AppError_1.AppError("JWT_SECRET is not set", 500, "MISSING_JWT_SECRET");
    }
    const payload = jsonwebtoken_1.default.verify(token, jwtSecret);
    const userId = typeof payload.sub === "string" ? payload.sub : undefined;
    if (!userId) {
        throw new AppError_1.AppError("Invalid token", 401, "INVALID_TOKEN");
    }
    return userId;
};
const initSocketServer = (server) => {
    if (io) {
        return;
    }
    io = new socket_io_1.Server(server, {
        cors: {
            origin: process.env.SOCKET_CORS_ORIGIN ?? "*",
            credentials: true,
        },
    });
    io.on("connection", (socket) => {
        try {
            const token = getTokenFromSocket(socket);
            if (!token) {
                socket.disconnect(true);
                return;
            }
            const userId = verifySocketToken(token);
            socket.data.userId = userId;
            socket.join(userRoom(userId));
        }
        catch {
            socket.disconnect(true);
        }
    });
};
exports.initSocketServer = initSocketServer;
const emitToUser = (userId, event, payload) => {
    if (!io) {
        return;
    }
    io.to(userRoom(userId)).emit(event, payload);
};
exports.emitToUser = emitToUser;
const getSocketServer = () => io;
exports.getSocketServer = getSocketServer;
const createHttpServer = (app) => (0, http_1.createServer)(app);
exports.createHttpServer = createHttpServer;
//# sourceMappingURL=socket.js.map