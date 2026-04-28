"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const database_1 = require("./config/database");
const redis_1 = require("./config/redis");
const errorHandler_1 = require("./middleware/errorHandler");
const authRoutes_1 = require("./routes/authRoutes");
const connectionRoutes_1 = require("./routes/connectionRoutes");
const postRoutes_1 = require("./routes/postRoutes");
const reactionRoutes_1 = require("./routes/reactionRoutes");
const userRoutes_1 = require("./routes/userRoutes");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/api/auth", authRoutes_1.authRouter);
app.use("/api/connections", connectionRoutes_1.connectionRouter);
app.use("/api/posts", postRoutes_1.postRouter);
app.use("/api/reactions", reactionRoutes_1.reactionRouter);
app.use("/users", userRoutes_1.userRouter);
app.use(errorHandler_1.errorHandler);
const port = process.env.PORT ? Number(process.env.PORT) : 3000;
const startServer = async () => {
    try {
        await (0, database_1.connectDatabase)();
        await (0, redis_1.connectRedis)();
        app.listen(port, () => {
            console.log(`Server listening on port ${port}`);
        });
    }
    catch (error) {
        console.error("Failed to start server", error);
        process.exit(1);
    }
};
startServer();
//# sourceMappingURL=index.js.map