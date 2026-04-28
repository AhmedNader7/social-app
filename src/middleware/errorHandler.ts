import { type ErrorRequestHandler } from "express";
import { AppError } from "../utils/AppError";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    const response: { status: "error"; message: string; code?: string } = {
      status: "error",
      message: err.message,
    };

    if (err.code) {
      response.code = err.code;
    }

    return res.status(err.statusCode).json(response);
  }

  console.error(err);

  return res.status(500).json({
    status: "error",
    message: "Internal Server Error",
  });
};
