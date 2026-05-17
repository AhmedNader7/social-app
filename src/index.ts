import "dotenv/config";
import express from "express";
import { connectDatabase } from "./config/database";
import { connectRedis } from "./config/redis";
import { registerProviders } from "./core/registerProviders";
import { initGraphQL } from "./graphql";
import { errorHandler } from "./middleware/errorHandler";
import { assetsRouter } from "./routes/assetsRoutes";
import { authRouter } from "./routes/authRoutes";
import { connectionRouter } from "./routes/connectionRoutes";
import { notificationRouter } from "./routes/notificationRoutes";
import { postRouter } from "./routes/postRoutes";
import { reactionRouter } from "./routes/reactionRoutes";
import { userRouter } from "./routes/userRoutes";
import { createHttpServer, initSocketServer } from "./socket";

const app = express();
app.use(express.json());

const httpServer = createHttpServer(app);
initSocketServer(httpServer);

registerProviders();

app.use("/api/auth", authRouter);
app.use("/api/assets", assetsRouter);
app.use("/api/connections", connectionRouter);
app.use("/api/notifications", notificationRouter);
app.use("/api/posts", postRouter);
app.use("/api/reactions", reactionRouter);
app.use("/users", userRouter);
app.use(errorHandler);

const port = process.env.PORT ? Number(process.env.PORT) : 3000;

const startServer = async () => {
  try {
    await connectDatabase();
    await connectRedis();
    await initGraphQL(app);

    httpServer.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
};

startServer();
