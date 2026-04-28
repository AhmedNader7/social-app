import "dotenv/config";
import express from "express";
import { connectDatabase } from "./config/database";
import { connectRedis } from "./config/redis";
import { errorHandler } from "./middleware/errorHandler";
import { authRouter } from "./routes/authRoutes";
import { connectionRouter } from "./routes/connectionRoutes";
import { postRouter } from "./routes/postRoutes";
import { reactionRouter } from "./routes/reactionRoutes";
import { userRouter } from "./routes/userRoutes";

const app = express();
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/connections", connectionRouter);
app.use("/api/posts", postRouter);
app.use("/api/reactions", reactionRouter);
app.use("/users", userRouter);
app.use(errorHandler);

const port = process.env.PORT ? Number(process.env.PORT) : 3000;

const startServer = async () => {
  try {
    await connectDatabase();
    await connectRedis();

    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
};

startServer();
