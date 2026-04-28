"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectionRequestModel = exports.connectionStatuses = void 0;
const mongoose_1 = require("mongoose");
exports.connectionStatuses = ["pending", "accepted", "declined"];
const connectionRequestSchema = new mongoose_1.Schema({
    sender: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    receiver: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    status: {
        type: String,
        required: true,
        enum: exports.connectionStatuses,
        default: "pending",
    },
}, { timestamps: true });
connectionRequestSchema.index({ sender: 1, receiver: 1 }, { unique: true });
exports.ConnectionRequestModel = (0, mongoose_1.model)("ConnectionRequest", connectionRequestSchema);
//# sourceMappingURL=ConnectionRequest.js.map