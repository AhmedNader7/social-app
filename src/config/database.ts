import mongoose from "mongoose";
import { AppError } from "../utils/AppError";

let listenersRegistered = false;

const registerConnectionListeners = () => {
  if (listenersRegistered) {
    return;
  }

  listenersRegistered = true;

  mongoose.connection.on("connected", () => {
    console.log("MongoDB connected");
  });

  mongoose.connection.on("disconnected", () => {
    console.log("MongoDB disconnected");
  });

  mongoose.connection.on("error", (error) => {
    console.error("MongoDB connection error:", error);
  });
};

export const connectDatabase = async (): Promise<void> => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new AppError("MONGO_URI is not set", 500, "MISSING_MONGO_URI");
  }

  registerConnectionListeners();

  if (mongoose.connection.readyState === 1) {
    return;
  }

  try {
    await mongoose.connect(mongoUri);
  } catch (error: unknown) {
    throw new AppError(
      "Failed to connect to MongoDB",
      500,
      "DB_CONNECTION_FAILED",
    );
  }
};
