import { type NextFunction, type Request, type Response } from "express";
import {
  type RemoveConnectionParamDTO,
  type RequestParamDTO,
} from "../dtos/connection/ConnectionParamsDTO";
import { type SendConnectionRequestDTO } from "../dtos/connection/ConnectionRequestDTO";
import { connectionService } from "../services/ConnectionService";
import { AppError } from "../utils/AppError";

export const sendRequest = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    }

    const payload = req.body as SendConnectionRequestDTO;
    const request = await connectionService.sendRequest(
      userId,
      payload.receiverId,
    );

    return res.status(201).json({
      id: request.id,
      sender: request.sender,
      receiver: request.receiver,
      status: request.status,
    });
  } catch (error) {
    return next(error);
  }
};

export const acceptRequest = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    }

    const params = req.params as RequestParamDTO;
    await connectionService.acceptRequest(params.requestId, userId);

    return res.status(200).json({ message: "Request accepted" });
  } catch (error) {
    return next(error);
  }
};

export const declineRequest = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    }

    const params = req.params as RequestParamDTO;
    await connectionService.declineRequest(params.requestId, userId);

    return res.status(200).json({ message: "Request declined" });
  } catch (error) {
    return next(error);
  }
};

export const cancelRequest = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    }

    const params = req.params as RequestParamDTO;
    await connectionService.cancelRequest(params.requestId, userId);

    return res.status(200).json({ message: "Request canceled" });
  } catch (error) {
    return next(error);
  }
};

export const removeConnection = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    }

    const params = req.params as RemoveConnectionParamDTO;
    await connectionService.removeConnection(userId, params.friendId);

    return res.status(200).json({ message: "Connection removed" });
  } catch (error) {
    return next(error);
  }
};
