"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDatabase = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const AppError_1 = require("../utils/AppError");
let listenersRegistered = false;
const registerConnectionListeners = () => {
    if (listenersRegistered) {
        return;
    }
    listenersRegistered = true;
    mongoose_1.default.connection.on("connected", () => {
        console.log("MongoDB connected");
    });
    mongoose_1.default.connection.on("disconnected", () => {
        console.log("MongoDB disconnected");
    });
    mongoose_1.default.connection.on("error", (error) => {
        console.error("MongoDB connection error:", error);
    });
};
const connectDatabase = async () => {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
        throw new AppError_1.AppError("MONGO_URI is not set", 500, "MISSING_MONGO_URI");
    }
    registerConnectionListeners();
    if (mongoose_1.default.connection.readyState === 1) {
        return;
    }
    try {
        await mongoose_1.default.connect(mongoUri);
    }
    catch (error) {
        throw new AppError_1.AppError("Failed to connect to MongoDB", 500, "DB_CONNECTION_FAILED");
    }
};
exports.connectDatabase = connectDatabase;
//# sourceMappingURL=database.js.map