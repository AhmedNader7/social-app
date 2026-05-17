import { createServer, type Server as HttpServer } from "http";
import { Server, type Socket } from "socket.io";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { AppError } from "./utils/AppError";
import {
  type NotificationEntityType,
  type NotificationType,
} from "./models/Notification";

export type NotificationEventPayload = {
  id: string;
  recipientId: string;
  senderId: string;
  type: NotificationType;
  isRead: boolean;
  entityId?: string;
  entityType?: NotificationEntityType;
  createdAt: string;
};

export type NewPostEventPayload = {
  id: string;
  authorId: string;
  content: string;
  mediaUrl?: string;
  createdAt: string;
};

export type ServerToClientEvents = {
  new_notification: (payload: NotificationEventPayload) => void;
  new_post: (payload: NewPostEventPayload) => void;
};

export type ClientToServerEvents = Record<string, never>;

export type SocketData = {
  userId: string;
};

export type AppSocketServer = Server<
  ClientToServerEvents,
  ServerToClientEvents,
  Record<string, never>,
  SocketData
>;

let io: AppSocketServer | null = null;

const userRoom = (userId: string): string => `user:${userId}`;

const getTokenFromSocket = (socket: Socket): string | null => {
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

const verifySocketToken = (token: string): string => {
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    throw new AppError("JWT_SECRET is not set", 500, "MISSING_JWT_SECRET");
  }

  const payload = jwt.verify(token, jwtSecret) as JwtPayload;
  const userId = typeof payload.sub === "string" ? payload.sub : undefined;

  if (!userId) {
    throw new AppError("Invalid token", 401, "INVALID_TOKEN");
  }

  return userId;
};

export const initSocketServer = (server: HttpServer): void => {
  if (io) {
    return;
  }

  io = new Server(server, {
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
    } catch {
      socket.disconnect(true);
    }
  });
};

export const emitToUser = <K extends keyof ServerToClientEvents>(
  userId: string,
  event: K,
  payload: Parameters<ServerToClientEvents[K]>[0],
): void => {
  if (!io) {
    return;
  }

  io.to(userRoom(userId)).emit(event, payload);
};

export const getSocketServer = (): AppSocketServer | null => io;

export const createHttpServer = (
  app: Parameters<typeof createServer>[0],
): HttpServer => createServer(app);
