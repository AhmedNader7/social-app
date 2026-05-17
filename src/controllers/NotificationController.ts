import { type NextFunction, type Request, type Response } from "express";
import { notificationService } from "../services/NotificationService";
import { type NotificationQueryDTO } from "../dtos/notification/NotificationQueryDTO";
import { type NotificationParamDTO } from "../dtos/notification/NotificationParamsDTO";
import { AppError } from "../utils/AppError";

export const getNotifications = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    }

    const query = req.query as NotificationQueryDTO;
    const result = await notificationService.getNotifications(
      userId,
      query.page,
      query.limit,
      query.unreadOnly,
    );

    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
};

export const markNotificationRead = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    }

    const params = req.params as NotificationParamDTO;
    await notificationService.markAsRead(params.notificationId, userId);

    return res.status(200).json({ message: "Notification marked as read" });
  } catch (error) {
    return next(error);
  }
};

export const markAllNotificationsRead = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    }

    await notificationService.markAllAsRead(userId);
    return res.status(200).json({ message: "Notifications marked as read" });
  } catch (error) {
    return next(error);
  }
};
