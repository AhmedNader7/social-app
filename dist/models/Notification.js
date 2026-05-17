"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationModel = exports.notificationEntityTypes = exports.notificationTypes = void 0;
const mongoose_1 = require("mongoose");
exports.notificationTypes = [
    "LIKE",
    "COMMENT",
    "CONNECTION_REQUEST",
    "CONNECTION_ACCEPTED",
];
exports.notificationEntityTypes = [
    "Post",
    "Comment",
    "ConnectionRequest",
    "User",
];
const notificationSchema = new mongoose_1.Schema({
    recipient: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    sender: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    type: {
        type: String,
        required: true,
        enum: exports.notificationTypes,
        index: true,
    },
    isRead: { type: Boolean, required: true, default: false, index: true },
    entityId: { type: mongoose_1.Schema.Types.ObjectId, index: true },
    entityType: { type: String, enum: exports.notificationEntityTypes },
}, { timestamps: true });
notificationSchema.index({ recipient: 1, createdAt: -1 });
exports.NotificationModel = (0, mongoose_1.model)("Notification", notificationSchema);
//# sourceMappingURL=Notification.js.map