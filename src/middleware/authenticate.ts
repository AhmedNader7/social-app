import { type NextFunction, type Request, type Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { AppError } from "../utils/AppError";

type AuthPayload = JwtPayload & {
  sub?: string;
  username?: string;
  roles?: string[];
};

export const authenticate = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Authentication required", 401, "AUTH_REQUIRED"));
  }

  const token = authHeader.slice("Bearer ".length);
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    return next(
      new AppError("JWT_SECRET is not set", 500, "MISSING_JWT_SECRET"),
    );
  }

  try {
    const payload = jwt.verify(token, jwtSecret) as AuthPayload;
    const userId = typeof payload.sub === "string" ? payload.sub : undefined;
    const username =
      typeof payload.username === "string" ? payload.username : undefined;
    const roles = Array.isArray(payload.roles) ? payload.roles : undefined;

    if (!userId || !username || !roles) {
      throw new AppError("Invalid token", 401, "INVALID_TOKEN");
    }

    req.user = { id: userId, username, roles };
    return next();
  } catch (_error) {
    return next(new AppError("Invalid or expired token", 401, "INVALID_TOKEN"));
  }
};
