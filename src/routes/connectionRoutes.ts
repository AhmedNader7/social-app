import { Router } from "express";
import {
  acceptRequest,
  cancelRequest,
  declineRequest,
  removeConnection,
  sendRequest,
} from "../controllers/ConnectionController";
import {
  removeConnectionParamSchema,
  requestParamSchema,
} from "../dtos/connection/ConnectionParamsDTO";
import { sendConnectionRequestSchema } from "../dtos/connection/ConnectionRequestDTO";
import { authenticate } from "../middleware/authenticate";
import {
  validateRequestBody,
  validateRequestParams,
} from "../middleware/validateRequest";

const router = Router();

router.post(
  "/request",
  authenticate,
  validateRequestBody(sendConnectionRequestSchema),
  sendRequest,
);
router.post(
  "/:requestId/accept",
  authenticate,
  validateRequestParams(requestParamSchema),
  acceptRequest,
);
router.post(
  "/:requestId/decline",
  authenticate,
  validateRequestParams(requestParamSchema),
  declineRequest,
);
router.delete(
  "/:requestId/cancel",
  authenticate,
  validateRequestParams(requestParamSchema),
  cancelRequest,
);
router.delete(
  "/remove/:friendId",
  authenticate,
  validateRequestParams(removeConnectionParamSchema),
  removeConnection,
);

export { router as connectionRouter };
