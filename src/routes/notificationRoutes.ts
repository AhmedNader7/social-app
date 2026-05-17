import { Router } from "express";
import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "../controllers/NotificationController";
import { notificationParamSchema } from "../dtos/notification/NotificationParamsDTO";
import { notificationQuerySchema } from "../dtos/notification/NotificationQueryDTO";
import { authenticate } from "../middleware/authenticate";
import {
  validateRequestParams,
  validateRequestQuery,
} from "../middleware/validateRequest";

const router = Router();

router.get(
  "/",
  authenticate,
  validateRequestQuery(notificationQuerySchema),
  getNotifications,
);

router.patch(
  "/:notificationId/read",
  authenticate,
  validateRequestParams(notificationParamSchema),
  markNotificationRead,
);

router.patch("/read-all", authenticate, markAllNotificationsRead);

export { router as notificationRouter };
