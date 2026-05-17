import { type NextFunction, type Request, type Response } from "express";
import { ZodError, type ZodTypeAny } from "zod";
import { AppError } from "../utils/AppError";

export const validateRequestBody =
  (schema: ZodTypeAny) =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req.body);
      req.body = parsed;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return next(
          new AppError("Invalid request body", 400, "VALIDATION_ERROR"),
        );
      }

      return next(error);
    }
  };

export const validateRequestParams =
  (schema: ZodTypeAny) =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req.params);
      req.params = parsed;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return next(
          new AppError("Invalid request parameters", 400, "VALIDATION_ERROR"),
        );
      }

      return next(error);
    }
  };

export const validateRequestQuery =
  (schema: ZodTypeAny) =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req.query);
      req.query = parsed;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return next(
          new AppError("Invalid request query", 400, "VALIDATION_ERROR"),
        );
      }

      return next(error);
    }
  };
