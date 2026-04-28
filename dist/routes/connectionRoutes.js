"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectionRouter = void 0;
const express_1 = require("express");
const ConnectionController_1 = require("../controllers/ConnectionController");
const ConnectionParamsDTO_1 = require("../dtos/connection/ConnectionParamsDTO");
const ConnectionRequestDTO_1 = require("../dtos/connection/ConnectionRequestDTO");
const authenticate_1 = require("../middleware/authenticate");
const validateRequest_1 = require("../middleware/validateRequest");
const router = (0, express_1.Router)();
exports.connectionRouter = router;
router.post("/request", authenticate_1.authenticate, (0, validateRequest_1.validateRequestBody)(ConnectionRequestDTO_1.sendConnectionRequestSchema), ConnectionController_1.sendRequest);
router.post("/:requestId/accept", authenticate_1.authenticate, (0, validateRequest_1.validateRequestParams)(ConnectionParamsDTO_1.requestParamSchema), ConnectionController_1.acceptRequest);
router.post("/:requestId/decline", authenticate_1.authenticate, (0, validateRequest_1.validateRequestParams)(ConnectionParamsDTO_1.requestParamSchema), ConnectionController_1.declineRequest);
router.delete("/:requestId/cancel", authenticate_1.authenticate, (0, validateRequest_1.validateRequestParams)(ConnectionParamsDTO_1.requestParamSchema), ConnectionController_1.cancelRequest);
router.delete("/remove/:friendId", authenticate_1.authenticate, (0, validateRequest_1.validateRequestParams)(ConnectionParamsDTO_1.removeConnectionParamSchema), ConnectionController_1.removeConnection);
//# sourceMappingURL=connectionRoutes.js.map