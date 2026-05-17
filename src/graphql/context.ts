import { type Request } from "express";
import { GraphQLError } from "graphql";
import jwt, { type JwtPayload } from "jsonwebtoken";
import type { AppSocketServer } from "../socket";

export type GraphQLContext = {
  currentUser?: {
    id: string;
    username?: string;
    roles?: string[];
  };
  io?: AppSocketServer | null;
};

const getBearerToken = (req: Request): string | null => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return null;
  }

  return header.slice("Bearer ".length);
};

export const buildContext = (
  req: Request,
  io?: AppSocketServer | null,
): GraphQLContext => {
  const token = getBearerToken(req);
  if (!token) {
    return { io };
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    throw new GraphQLError("JWT_SECRET is not set", {
      extensions: { code: "INTERNAL_SERVER_ERROR" },
    });
  }

  try {
    const payload = jwt.verify(token, jwtSecret) as JwtPayload;
    const userId = typeof payload.sub === "string" ? payload.sub : undefined;
    const username =
      typeof payload.username === "string" ? payload.username : undefined;
    const roles = Array.isArray(payload.roles) ? payload.roles : undefined;

    if (!userId) {
      return { io };
    }

    return { currentUser: { id: userId, username, roles }, io };
  } catch (_error) {
    throw new GraphQLError("Invalid or expired token", {
      extensions: { code: "UNAUTHENTICATED" },
    });
  }
};
