"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeConnection = exports.cancelRequest = exports.declineRequest = exports.acceptRequest = exports.sendRequest = void 0;
const ConnectionService_1 = require("../services/ConnectionService");
const AppError_1 = require("../utils/AppError");
const sendRequest = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError_1.AppError("Authentication required", 401, "AUTH_REQUIRED");
        }
        const payload = req.body;
        const request = await ConnectionService_1.connectionService.sendRequest(userId, payload.receiverId);
        return res.status(201).json({
            id: request.id,
            sender: request.sender,
            receiver: request.receiver,
            status: request.status,
        });
    }
    catch (error) {
        return next(error);
    }
};
exports.sendRequest = sendRequest;
const acceptRequest = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError_1.AppError("Authentication required", 401, "AUTH_REQUIRED");
        }
        const params = req.params;
        await ConnectionService_1.connectionService.acceptRequest(params.requestId, userId);
        return res.status(200).json({ message: "Request accepted" });
    }
    catch (error) {
        return next(error);
    }
};
exports.acceptRequest = acceptRequest;
const declineRequest = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError_1.AppError("Authentication required", 401, "AUTH_REQUIRED");
        }
        const params = req.params;
        await ConnectionService_1.connectionService.declineRequest(params.requestId, userId);
        return res.status(200).json({ message: "Request declined" });
    }
    catch (error) {
        return next(error);
    }
};
exports.declineRequest = declineRequest;
const cancelRequest = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError_1.AppError("Authentication required", 401, "AUTH_REQUIRED");
        }
        const params = req.params;
        await ConnectionService_1.connectionService.cancelRequest(params.requestId, userId);
        return res.status(200).json({ message: "Request canceled" });
    }
    catch (error) {
        return next(error);
    }
};
exports.cancelRequest = cancelRequest;
const removeConnection = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError_1.AppError("Authentication required", 401, "AUTH_REQUIRED");
        }
        const params = req.params;
        await ConnectionService_1.connectionService.removeConnection(userId, params.friendId);
        return res.status(200).json({ message: "Connection removed" });
    }
    catch (error) {
        return next(error);
    }
};
exports.removeConnection = removeConnection;
//# sourceMappingURL=ConnectionController.js.map